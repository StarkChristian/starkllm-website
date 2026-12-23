#!/usr/bin/env node
// Builds the text "Lucy online" may answer from: functions/api/_lucy-knowledge.js (not in git, written by every build).
// Source: Lucy's own search index of the built site (dist/assets/lucy/index-<lang>.json, made by build-lucy-index.mjs),
// so it is exactly the public text of our pages, per language, and nothing else. Run after build-lucy-index.mjs.
//
// One block per language. A block must stay well under 100,000 tokens (above that the model's price is five times higher),
// so pages are added in the order below until the estimated budget is used; what did not fit is printed.
// The estimate is rough on purpose (no API call, no key at build time). `node tools/lucy-redteam.mjs --count --live`
// prints the real numbers once a key exists.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IDX = join(ROOT, 'dist/assets/lucy');
const OUT = join(ROOT, 'functions/api/_lucy-knowledge.js');
const SITE = 'https://www.starkllm.com';
export const BUDGET = 70_000; // estimated tokens per language

// Most useful first. Pages not listed (legal texts, contact, code signing ...) are left out: Lucy online gives no legal advice.
const ORDER = ['/help', '/download', '/features', '/', '/privacy', '/phone', '/about', '/themes', '/tech-privacy', '/tech-local-models',
  '/tech-knowledge-base', '/tech-rag', '/tech-hybrid-search', '/tech-semantic-chunking', '/tech-workspaces', '/tech-multimodal',
  '/tech-local-tools', '/tech-voice', '/tech-themes', '/manual'];

/** Rough token estimate: Latin text about 3.3 characters per token, Arabic script about 1.8, Chinese and Japanese under 1 (counted high on purpose). */
export function estimateTokens(s) {
  let n = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if ((c >= 0x3040 && c <= 0x30ff) || (c >= 0x3400 && c <= 0x9fff) || (c >= 0xf900 && c <= 0xfaff) || (c >= 0xff00 && c <= 0xffef)) n += 1.2;
    else if (c >= 0x0600 && c <= 0x06ff) n += 0.55;
    else n += 0.3;
  }
  return Math.ceil(n);
}

const bare = (u, lang, isDefault) => (isDefault ? u : u.replace(new RegExp(`^/${lang}(?=/|$)`), '') || '/');

export function knowledgeFor(data, isDefault) {
  const lang = data.lang;
  const byPage = new Map();
  for (const [pi, , h, t] of data.c) {
    if (!byPage.has(pi)) byPage.set(pi, []);
    byPage.get(pi).push([h, t]);
  }
  const parts = [], left = [];
  let used = 0;
  for (const want of ORDER) {
    const pi = data.pages.findIndex((p) => bare(p.u, lang, isDefault) === want);
    if (pi < 0 || !byPage.has(pi)) continue;
    const lines = [`# ${data.pages[pi].t} (${SITE}${data.pages[pi].u})`];
    let last = null;
    for (const [h, t] of byPage.get(pi)) {
      if (h && h !== last && h !== data.pages[pi].t) lines.push(`## ${h}`);
      last = h;
      lines.push(t);
    }
    const text = lines.join('\n');
    const cost = estimateTokens(text);
    if (used + cost > BUDGET) { left.push(want); continue; }
    used += cost;
    parts.push(text);
  }
  const help = data.pages.find((p) => bare(p.u, lang, isDefault) === '/help');
  return { help: SITE + (help ? help.u : '/help'), text: parts.join('\n\n'), est: used, left };
}

export function build() {
  if (!existsSync(IDX)) throw new Error('dist/assets/lucy missing: run the site build first');
  const out = {}, report = [];
  for (const f of readdirSync(IDX).filter((n) => /^index-[a-z]+\.json$/.test(n)).sort()) {
    const data = JSON.parse(readFileSync(join(IDX, f), 'utf8'));
    const k = knowledgeFor(data, data.pages.some((p) => p.u === '/help'));
    if (!k.text) throw new Error(`[lucy-knowledge] ${data.lang}: no text`);
    out[data.lang] = { help: k.help, text: k.text };
    report.push(`${data.lang}: ${(k.text.length / 1000).toFixed(0)}k chars, about ${(k.est / 1000).toFixed(0)}k tokens${k.left.length ? `, left out ${k.left.join(' ')}` : ''}`);
  }
  const js = '// Written by tools/build-lucy-knowledge.mjs from the built site. Do not edit; not in git.\n'
    + `export const KNOWLEDGE = ${JSON.stringify(out).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')};\n`;
  writeFileSync(OUT, js);
  console.log('[lucy-knowledge] ' + report.join(' | '));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) build();
