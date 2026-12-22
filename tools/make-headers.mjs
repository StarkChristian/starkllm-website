// Runs at the end of `npm run build`:
//  1. copies functions/ (the /api/newsletter endpoint) into dist/functions/, so a deploy of dist/ always carries it
//     (the deploy of 12 Dec 2026 dropped it because it was copied by hand);
//  2. fills the inline-script hashes into dist/_headers (template: public/_headers) and, only when the built pages carry
//     the Turnstile widget (a site key was set), allows Cloudflare's challenge host for scripts and frames;
//  3. runs tools/deploy-check.mjs on dist/.
import fs from 'node:fs';
import path from 'node:path';
import { inlineScripts } from './inline-scripts.mjs';
import { checkDeployDir, hasTurnstile, TURNSTILE_HOST } from './deploy-check.mjs';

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
let out = template.replace('__INLINE_SCRIPT_HASHES__', list);
const widget = hasTurnstile(root);
if (widget) {
  // Turnstile needs its script and its frame from this one host, nothing else (no connect-src: the page itself calls only /api/newsletter)
  const before = out;
  out = out.replace("script-src 'self' ", `script-src 'self' ${TURNSTILE_HOST} `).replace("; object-src 'none'", `; frame-src ${TURNSTILE_HOST}; object-src 'none'`);
  if (out.split(TURNSTILE_HOST).length !== before.split(TURNSTILE_HOST).length + 2) {
    console.error('[headers] could not add the Turnstile host to the CSP: public/_headers changed its shape');
    process.exit(1);
  }
}
fs.writeFileSync(file, out);
console.log(`[headers] functions/ copied; CSP lists ${hashes.size} inline script hashes; Turnstile widget: ${widget ? 'yes, challenge host allowed' : 'no'}`);

const problems = checkDeployDir(root);
if (problems.length) {
  for (const p of problems) console.error('[deploy-check] ' + p);
  process.exit(1);
}
console.log('[deploy-check] OK: ' + root);
