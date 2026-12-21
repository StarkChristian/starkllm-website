#!/usr/bin/env node
// Checks the first-visit language redirect of the built home page (dist/index.html): the inline script in SiteLayout.astro is run
// with fake browsers. pt, pt-BR and pt-PT must go to /pt/; every other language must still go to its own page; English stays.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(process.argv[2] || 'dist/index.html', 'utf8');
const m = html.match(/<script[^>]*data-lang-targets="([^"]*)"[^>]*>([\s\S]*?)<\/script>/);
if (!m) { console.error('no first-visit script in dist/index.html'); process.exit(1); }
const targets = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const code = m[2];
const run = (languages, referrer = '', hash = '') => {
  let moved = null;
  const location = { hostname: 'www.starkllm.com', search: '', hash, replace: (u) => { moved = u; } };
  const document = { currentScript: { getAttribute: () => targets }, referrer };
  vm.runInNewContext(code, { document, location, navigator: { languages, language: languages[0] }, URL });
  return moved;
};
const cases = [
  [['pt'], '/pt/'], [['pt-BR'], '/pt/'], [['pt-PT'], '/pt/'], [['PT-br', 'en'], '/pt/'], [['en-US', 'pt-BR'], null], [['pt-BR', 'en-US'], '/pt/'],
  [['de-AT'], '/de/'], [['es-MX'], '/es/'], [['fr-CA'], '/fr/'], [['it'], '/it/'], [['tr'], '/tr/'], [['ja'], '/ja/'], [['zh-CN'], '/zh/'],
  [['ar-EG'], '/ar/'], [['fa-IR'], '/fa/'], [['en'], null], [['ko', 'pt'], '/pt/'], [['ko'], null],
];
let bad = 0;
for (const [langs, want] of cases) { const got = run(langs); if (got !== want) { bad++; console.log(`FAIL ${langs} -> ${got}, expected ${want}`); } }
if (run(['pt'], 'https://www.starkllm.com/features') !== null) { bad++; console.log('FAIL referrer inside the site must not redirect'); }
if (run(['pt'], '', '#lang-en') !== null) { bad++; console.log('FAIL #lang-en must not redirect'); }
console.log(bad ? `first-visit: ${bad} failures` : `first-visit: ${cases.length + 2} checks OK (pt, pt-BR, pt-PT -> /pt/; other languages unchanged)`);
process.exit(bad ? 1 : 0);
