#!/usr/bin/env node
// Mixed right-to-left and left-to-right text on the built pages (owner, 12 Dec 2026). In a Persian or Arabic sentence a
// Latin phrase made of several pieces ("StarkLLM 2.8.0", "qwen3:14b", "Settings > About", a URL, "RTX 3060 8 GB") is
// split by the bidi algorithm wherever a space, a dot or an isolated piece (<bdi>2.8.0</bdi>, LRI 2.8.0 PDI) sits between the
// parts: the page then shows "2.8.0 StarkLLM". The same happens the other way round with a Persian phrase inside an
// English page. Fix at the root, for every page and every text source at once: after `astro build` this pass walks the
// <body> of every page in dist/ and wraps each multi-part run of the other direction in <bdi dir="ltr"> (on rtl pages)
// or <bdi dir="rtl"> (on ltr pages), so the run stays one unit in its own order.
// - Only text in the page is touched, never attributes, <head>, scripts, styles, svg, form controls, code/pre/kbd/samp
//   or anything already inside an element with a dir attribute. The wording is never changed, only isolated.
// - A run never crosses a block boundary and always encloses whole elements, so the HTML stays well nested.
// - Lists keep their own separators: a Persian/Arabic comma or "و" ends a run, and numbers without letters
//   ("2.7.0، 2.6.0 و 2.5.0", "2.8.0", "50%") are left alone (they already show correctly); dates and other numbers with
//   inner separators ("2026-12-08", "10:30") are isolated, because in Arabic text they would otherwise turn around.
// - A single Latin word ("StarkLLM", "n8n") needs nothing and is left alone.
// Run: node tools/bidi-isolate.mjs [--root dist] [--check]  (--check: report only, change nothing; exit 1 if a run is open)
// It also runs by itself at the end of `astro build` (integration in astro.config.mjs).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const INLINE = new Set(['a', 'abbr', 'b', 'bdi', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'kbd', 'mark', 'q', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
// skipped as a whole: their text is not page text, or must not get markup
const RAW = new Set(['script', 'style', 'svg', 'math', 'template', 'noscript', 'textarea', 'select', 'option', 'title', 'pre', 'canvas', 'iframe', 'object']);
// elements whose content already runs left to right on its own
const LTR_TAGS = new Set(['code', 'kbd', 'samp', 'pre', 'bdo']);

const OPEN = '\uE000', CLOSE = '\uE001', BREAK = '\uE003', SOFT = '\uE004';
const ENT = { amp: '&', quot: '"', apos: "'", '#39': "'", '#x27': "'", nbsp: '\u00A0', '#160': '\u00A0' };
const TOKEN = /<!--[\s\S]*?-->|<\/?([a-zA-Z][\w-]*)(?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*\s*\/?>|&(#x?[0-9a-fA-F]+|[a-zA-Z]+);|[^<&]/g;
const attrOf = (tag, n) => { const m = tag.match(new RegExp(`\\s${n}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i')); return m ? (m[2] ?? m[3] ?? m[4]) : null; };

const LAT = 'A-Za-z\\u00C0-\\u024F';
const ARA = '\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFC';
const MARKS = `${OPEN}${CLOSE}${SOFT}`;
const SIDE = {
  // on rtl pages: runs of Latin letters, digits and the neutrals that join them
  rtl: {
    run: new RegExp(`[${LAT}0-9${MARKS} \\u00A0.,:;\\-_/+@#&'’()%=~*|>›→]+`, 'g'),
    lead: /^[ \u00A0.,:;\-_/+@#&'’)=~*|>›→\uE004]/, trail: /[ \u00A0.,:;\-_/+@#&'’(=~*|>›→\uE004]$/,
    letter: new RegExp(`[${LAT}]`), word: new RegExp(`^[${LAT}][${LAT}0-9]*$`),
    plainNumber: /^(\d+([.,]\d+)*%?)$/, dir: 'ltr', ctxDir: 'ltr',
  },
  // on ltr pages: runs of Arabic-script letters (Persian, Arabic) with spaces and ZWNJ
  ltr: {
    run: new RegExp(`[${ARA}\\u200C${MARKS} \\u00A0]+`, 'g'),
    lead: /^[ \u00A0‌\uE004]/, trail: /[ \u00A0‌\uE004]$/,
    letter: new RegExp(`[${ARA}]`), word: new RegExp(`^[${ARA}\\u200C]+$`),
    plainNumber: /^$/, dir: 'rtl', ctxDir: 'rtl',
  },
};

/** Split the body into one-character units: text characters, and one placeholder per tag/entity/comment/raw block. */
function units(html, from, side) {
  const out = []; // {c, a, b, ctx, name, tag}
  const stack = []; // {name, iso}
  const inCtx = () => stack.some((e) => e.iso);
  TOKEN.lastIndex = from;
  let m;
  while ((m = TOKEN.exec(html))) {
    const t = m[0], a = m.index;
    if (t[0] === '<' && t[1] === '!') { out.push({ c: SOFT, a, b: a + t.length, ctx: inCtx() }); continue; }
    if (t[0] === '<' && m[1]) {
      const name = m[1].toLowerCase();
      const closing = t[1] === '/';
      if (!closing && RAW.has(name)) { // skip to the matching end tag
        // never search in html.toLowerCase(): the Turkish "\u0130" becomes two characters there, every position after it
        // shifts, and a page with many of them sent this loop back to its start for good (19 Dec 2026)
        const endTag = new RegExp(`</${name}[^>]*>`, 'gi');
        endTag.lastIndex = TOKEN.lastIndex;
        const stop = endTag.exec(html) ? endTag.lastIndex : html.length;
        out.push({ c: BREAK, a, b: stop, ctx: inCtx() });
        TOKEN.lastIndex = stop;
        continue;
      }
      if (closing) {
        const i = stack.map((e) => e.name).lastIndexOf(name);
        if (i >= 0) stack.length = i;
        out.push({ c: INLINE.has(name) ? CLOSE : BREAK, a, b: a + t.length, ctx: inCtx(), name });
        continue;
      }
      const dirAttr = attrOf(t, 'dir');
      const ctx = inCtx();
      if (VOID.has(name) || t.endsWith('/>')) { out.push({ c: name === 'wbr' ? SOFT : BREAK, a, b: a + t.length, ctx }); continue; }
      const iso = (side.ctxDir === 'ltr' && LTR_TAGS.has(name)) || (dirAttr && dirAttr.toLowerCase() !== 'auto');
      stack.push({ name, iso });
      out.push({ c: INLINE.has(name) ? OPEN : BREAK, a, b: a + t.length, ctx, name, tag: t, iso: iso || name === 'bdi' });
      continue;
    }
    if (t[0] === '&' && m[2]) { out.push({ c: ENT[m[2].toLowerCase()] ?? BREAK, a, b: a + t.length, ctx: inCtx() }); continue; }
    // text; the isolate controls already in the texts (LRI RLI FSI … PDI) nest like elements
    const c = t === '\u2066' || t === '\u2067' || t === '\u2068' ? OPEN : t === '\u2069' ? CLOSE : t === '\u200E' || t === '\u200F' ? SOFT : t;
    out.push({ c, a, b: a + t.length, ctx: inCtx(), ...(c === OPEN || c === CLOSE ? { name: 'iso', iso: t !== '\u2067' } : {}) });
  }
  return out;
}

/** Pieces of [s, e) that never leave the depth they start at (whole elements only). */
function balanced(str, s, e, out) {
  let depth = 0;
  for (let i = s; i < e; i++) {
    if (str[i] === OPEN) depth++;
    else if (str[i] === CLOSE && --depth < 0) { balanced(str, s, i, out); balanced(str, i + 1, e, out); return; }
  }
  if (depth > 0) { // an element opens and does not close inside: cut at the last such opening
    let d = 0;
    for (let i = e - 1; i >= s; i--) {
      if (str[i] === CLOSE) d++;
      else if (str[i] === OPEN && --d < 0) { balanced(str, s, i, out); balanced(str, i + 1, e, out); return; }
    }
  }
  if (e > s) out.push([s, e]);
}

const matchOf = (str, i) => { let d = 0; for (let j = i; j < str.length; j++) { if (str[j] === OPEN) d++; else if (str[j] === CLOSE && --d === 0) return j; } return -1; };

function trim(str, s, e, side) {
  for (;;) {
    while (s < e && side.lead.test(str[s])) s++;
    while (e > s && side.trail.test(str[e - 1])) e--;
    if (side.dir === 'ltr' && e > s) {
      const p = str.slice(s, e);
      // brackets around the whole run belong to the sentence around it: "(Run anyway)" keeps its outer brackets there
      if (p[0] === '(' && p[p.length - 1] === ')' && depthOk(p.slice(1, -1))) { s++; e--; continue; }
      const open = (p.match(/\(/g) || []).length, close = (p.match(/\)/g) || []).length;
      // a bracket that opens or closes outside the run stays in the sentence: "(Windows Terminal یا ...)", "Ollama (StarkLLM ..."
      if (open > close) { const k = p.lastIndexOf('('); if (k === 0) s++; else e = s + k; continue; }
      if (close > open) { const k = p.indexOf(')'); if (k === p.length - 1) e--; else s = s + k + 1; continue; }
    }
    return [s, e];
  }
}
const depthOk = (p) => { let d = 0; for (const ch of p) { if (ch === '(') d++; else if (ch === ')' && --d < 0) return false; } return d === 0; };

/** Runs to isolate on one page, as [startUnit, endUnit) pairs. */
function findRuns(u, side) {
  const str = u.map((x) => x.c).join('');
  const runs = [];
  const consider = (s0, e0) => {
    let [s, e] = trim(str, s0, e0, side);
    if (e <= s || u[s].ctx) return;
    // a whole isolating element (bdi, code, dir=…) is already fine: look inside it instead
    if (str[s] === OPEN && matchOf(str, s) === e - 1) {
      if (u[s].iso) return;
      return consider(s + 1, e - 1);
    }
    // the whole content of a <bdi> is already isolated
    if (s > 0 && u[s - 1].c === OPEN && u[s - 1].name === 'bdi' && matchOf(str, s - 1) === e) return;
    const plainOf = (a, b) => str.slice(a, b).replace(/[\uE000-\uE004]/g, '').replace(/\u00A0/g, ' ');
    const plain = plainOf(s, e);
    if (side.dir === 'ltr') {
      // a list number in front ("3. Ollama") belongs to the sentence, not to the name
      if (/^\d+[.)]\s/.test(plain) && /\d/.test(str[s])) { let k = s; while (k < e && /[\d.)]/.test(str[k])) k++; return consider(k, e); }
      // an isolate in the text (<bdi>, LRI...PDI) is a boundary the author chose; a run may still join it to a name
      // ("StarkLLM <bdi>2.8.0</bdi>"), but a bare count after it belongs to the sentence ("<LRI>StarkLLM<PDI> 23 themes")
      // Join only a version ("StarkLLM <bdi>2.8.0</bdi>") or a bracketed part ("Word (<LRI>DOCX<PDI>)"); other isolated
      // pieces are separate items of the sentence ("in Windows <LRI>OLLAMA_THINK=true<PDI>") and stay apart.
      for (let k = s; k < e; k++) {
        if (str[k] !== OPEN || (u[k].name !== 'bdi' && u[k].name !== 'iso')) continue;
        const j = matchOf(str, k);
        if (j < 0 || j >= e) break;
        const seg = plainOf(k + 1, j).trim();
        if (/^v?\d+(\.\d+)+$/.test(seg) || (str[k - 1] === '(' && str[j + 1] === ')')) { k = j; continue; }
        consider(s, k); consider(j + 1, e); return;
      }
      let last = -1;
      for (let k = s; k < e; k++) if ((str[k] === OPEN || str[k] === CLOSE) && (u[k].name === 'bdi' || u[k].name === 'iso')) last = k;
      if (last >= 0 && /^\s*\d+\s*$/.test(plainOf(last + 1, e))) return consider(s, last + 1);
    }
    if (!side.letter.test(plain) && !/\d/.test(plain)) return;
    if (side.word.test(plain) || side.plainNumber.test(plain)) return;
    if (side.dir === 'ltr' && !side.letter.test(plain)) {
      // numbers without letters: never join them into one left-to-right block (a list must keep the page's order)
      if (/[\uE000\uE001]/.test(str.slice(s, e))) return;
      if (/\s/.test(plain)) { for (const m of str.slice(s, e).matchAll(/\S+/g)) consider(s + m.index, s + m.index + m[0].length); return; }
    }
    runs.push([s, e, plain]);
  };
  for (const m of str.matchAll(side.run)) {
    const pieces = [];
    balanced(str, m.index, m.index + m[0].length, pieces);
    for (const [s, e] of pieces) consider(s, e);
  }
  return runs;
}

export function isolatePage(html) {
  const dirM = html.match(/<html\b[^>]*\sdir="(rtl|ltr)"/i);
  const lang = (html.match(/<html\b[^>]*\slang="([^"]+)"/i) || [])[1] || '';
  const side = SIDE[dirM ? dirM[1].toLowerCase() : 'ltr'];
  const body = html.search(/<body\b/i);
  if (body < 0) return { html, runs: [], lang };
  const u = units(html, body, side);
  const runs = findRuns(u, side);
  let out = html;
  for (const [s, e] of [...runs].sort((x, y) => y[0] - x[0])) {
    out = out.slice(0, u[e - 1].b) + '</bdi>' + out.slice(u[e - 1].b);
    out = out.slice(0, u[s].a) + `<bdi dir="${side.dir}">` + out.slice(u[s].a);
  }
  return { html: out, runs: runs.map((r) => r[2]), lang };
}

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });

export function isolateDist(root, { check = false, log = console.log } = {}) {
  const per = {};
  let total = 0;
  for (const f of walk(root)) {
    const src = readFileSync(f, 'utf8');
    const { html, runs, lang } = isolatePage(src);
    if (!runs.length) continue;
    const l = (lang || '?').split('-')[0];
    per[l] = per[l] || { pages: 0, runs: 0, samples: new Map() };
    per[l].pages++; per[l].runs += runs.length; total += runs.length;
    for (const r of runs) per[l].samples.set(r, (per[l].samples.get(r) || 0) + 1);
    if (!check) writeFileSync(f, html);
    if (process.env.BIDI_VERBOSE) log(`  ${relative(root, f)}: ${runs.join(' | ')}`);
  }
  const line = Object.entries(per).sort().map(([l, v]) => `${l}: ${v.runs} runs on ${v.pages} pages`).join(' | ');
  log(`[bidi] ${check ? 'would isolate' : 'isolated'} ${total} mixed-direction runs. ${line || 'none'}`);
  return per;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  const i = process.argv.indexOf('--root');
  const root = i > 0 ? process.argv[i + 1] : 'dist';
  const check = process.argv.includes('--check');
  const per = isolateDist(root, { check });
  if (process.argv.includes('--samples')) {
    for (const [l, v] of Object.entries(per)) {
      console.log(`--- ${l}: ${v.samples.size} distinct`);
      for (const [r, n] of [...v.samples].sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(4)}  ${r}`);
    }
  }
  if (check && Object.values(per).some((v) => v.runs)) process.exitCode = 1;
}
