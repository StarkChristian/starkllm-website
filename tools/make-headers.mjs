// Runs at the end of `npm run build`:
//  1. copies functions/ (the /api/newsletter endpoint) into dist/functions/, so a deploy of dist/ always carries it
//     (the deploy of 12 Dec 2026 dropped it because it was copied by hand);
//  2. fills the inline-script hashes into dist/_headers (template: public/_headers);
//  3. runs tools/deploy-check.mjs on dist/.
import fs from 'node:fs';
import path from 'node:path';
import { inlineScripts } from './inline-scripts.mjs';
import { checkDeployDir } from './deploy-check.mjs';

const root = path.resolve(process.argv[2] || 'dist');
const src = path.resolve('functions');
if (!fs.existsSync(path.join(src, 'api', 'newsletter.js'))) {
  console.error('[headers] functions/api/newsletter.js is missing in the source tree');
  process.exit(1);
}
fs.rmSync(path.join(root, 'functions'), { recursive: true, force: true });
fs.cpSync(src, path.join(root, 'functions'), { recursive: true });

const file = path.join(root, '_headers');
const template = fs.readFileSync(file, 'utf8');
const { hashes } = inlineScripts(root);
const list = [...hashes.keys()].sort().map((h) => `'${h}'`).join(' ');
fs.writeFileSync(file, template.replace('__INLINE_SCRIPT_HASHES__', list));
console.log(`[headers] functions/ copied; CSP lists ${hashes.size} inline script hashes`);

const problems = checkDeployDir(root);
if (problems.length) {
  for (const p of problems) console.error('[deploy-check] ' + p);
  process.exit(1);
}
console.log('[deploy-check] OK: ' + root);
