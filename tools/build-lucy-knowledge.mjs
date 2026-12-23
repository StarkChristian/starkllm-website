#!/usr/bin/env node
// Check and report for "Lucy online" (docs/lucy-online.md), run after build-lucy-index.mjs in `npm run build`:
// puts the help text together for every language exactly as the server function does (functions/api/_lucy-knowledge.js,
// from dist/assets/lucy/index-<lang>.json), prints its size and the pages that did not fit into the budget, and stops the
// build when a language has no text. It writes no file: the function reads the index of the deployed site itself.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { knowledgeFor, LANGS } from '../functions/api/_lucy-knowledge.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IDX = join(ROOT, 'dist/assets/lucy');

/** { lang: { help, text, est, left } } for the built site */
export function build() {
  const out = {};
  for (const lang of LANGS) {
    const f = join(IDX, `index-${lang}.json`);
    if (!existsSync(f)) throw new Error(`[lucy-knowledge] ${f} is missing: run the site build first`);
    out[lang] = knowledgeFor(JSON.parse(readFileSync(f, 'utf8')));
    if (!out[lang].text) throw new Error(`[lucy-knowledge] ${lang}: no text`);
  }
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const k = build();
  console.log('[lucy-knowledge] ' + Object.entries(k).map(([lang, v]) => `${lang}: ${(v.text.length / 1000).toFixed(0)}k chars, about ${(v.est / 1000).toFixed(0)}k tokens${v.left.length ? `, left out ${v.left.join(' ')}` : ''}`).join(' | '));
}
