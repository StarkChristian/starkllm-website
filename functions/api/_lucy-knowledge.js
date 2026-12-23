// The text "Lucy online" may answer from. It is not a copy kept somewhere: it is put together from Lucy's own search index
// of the deployed site (/assets/lucy/index-<lang>.json, written by tools/build-lucy-index.mjs at every build), so it is
// always exactly the public text of our pages in that language and nothing else. Read once per language and kept in memory.
//
// One block per language. A block must stay well under 100,000 tokens (above that the model's price is five times higher),
// so pages are added in the order below until the estimated budget is used. The estimate is rough on purpose;
// `node tools/build-lucy-knowledge.mjs` prints it for the built site, `node tools/lucy-redteam.mjs --live --count` the real numbers.

export const LANGS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'tr', 'zh', 'ja', 'ar', 'fa'];
export const BUDGET = 70_000; // estimated tokens per language
const SITE = 'https://www.starkllm.com';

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

/** Lucy's index of one language -> { help, text, est, left }: the help page's address, the text, its estimated tokens, pages that did not fit. */
export function knowledgeFor(data) {
  const lang = data.lang;
  const isDefault = data.pages.some((p) => p.u === '/help');
  const bare = (u) => (isDefault ? u : u.replace(new RegExp(`^/${lang}(?=/|$)`), '') || '/');
  const byPage = new Map();
  for (const [pi, , h, t] of data.c) {
    if (!byPage.has(pi)) byPage.set(pi, []);
    byPage.get(pi).push([h, t]);
  }
  const parts = [], left = [];
  let used = 0;
  for (const want of ORDER) {
    const pi = data.pages.findIndex((p) => bare(p.u) === want);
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
  const help = data.pages.find((p) => bare(p.u) === '/help');
  return { help: SITE + (help ? help.u : '/help'), text: parts.join('\n\n'), est: used, left };
}

const memory = new Map(); // lang -> Promise<{ help, text } | null>, for the life of this worker (a new deploy starts a new one)

/** The help text of one language, from the site's own files (env.ASSETS on Cloudflare Pages). null if it cannot be read. */
export function loadKnowledge(lang, env, request, fetchFn = fetch) {
  if (!LANGS.includes(lang)) return Promise.resolve(null);
  if (!memory.has(lang)) {
    const url = new URL(`/assets/lucy/index-${lang}.json`, request.url);
    const p = Promise.resolve()
      .then(() => (env.ASSETS ? env.ASSETS.fetch(url) : fetchFn(url)))
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { const k = data && knowledgeFor(data); return k && k.text ? { help: k.help, text: k.text } : null; })
      .catch(() => null)
      .then((k) => { if (!k) memory.delete(lang); return k; });   // a failure is not remembered
    memory.set(lang, p);
  }
  return memory.get(lang);
}
