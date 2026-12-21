// Checks a folder that is about to go live (dist/ after the build, or the gh-pages checkout before the push):
//   node tools/deploy-check.mjs <folder>
// Stops with exit code 1 when the newsletter endpoint is missing or differs from the source, when _headers is missing or
// still has its placeholder, when a header line is longer than Cloudflare's 2,000 characters, or when a page has an inline
// script whose hash is not in the CSP (the browser would block it) or an inline event handler.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inlineScripts } from './inline-scripts.mjs';

const lf = (t) => t.replace(/\r\n?/g, '\n'); // checkouts differ only in line endings

export function checkDeployDir(root, sourceFunctions = path.resolve('functions')) {
  const problems = [];
  const fn = path.join(root, 'functions', 'api', 'newsletter.js');
  if (!fs.existsSync(fn)) problems.push('functions/api/newsletter.js is missing: the sign-up form would post to nothing');
  else if (fs.existsSync(path.join(sourceFunctions, 'api', 'newsletter.js'))
    && lf(fs.readFileSync(fn, 'utf8')) !== lf(fs.readFileSync(path.join(sourceFunctions, 'api', 'newsletter.js'), 'utf8'))) {
    problems.push('functions/api/newsletter.js differs from the source branch');
  }
  const hf = path.join(root, '_headers');
  if (!fs.existsSync(hf)) return [...problems, '_headers is missing'];
  const headers = fs.readFileSync(hf, 'utf8');
  if (headers.includes('__INLINE_SCRIPT_HASHES__')) problems.push('_headers still has its placeholder (run tools/make-headers.mjs)');
  headers.split('\n').forEach((l, i) => { if (l.length > 2000) problems.push(`_headers line ${i + 1} is ${l.length} characters (limit 2000)`); });
  for (const h of ['Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy', 'X-Frame-Options']) {
    if (!headers.includes(h + ':')) problems.push(`_headers has no ${h}`);
  }
  const csp = (headers.match(/Content-Security-Policy:([^\n]*)/) || [])[1] || '';
  if (!/frame-ancestors 'none'/.test(csp)) problems.push("CSP has no frame-ancestors 'none'");
  const { hashes, handlers } = inlineScripts(root);
  for (const [h, page] of hashes) if (!csp.includes(`'${h}'`)) problems.push(`inline script on ${page} is not in the CSP (${h})`);
  for (const h of handlers.slice(0, 20)) problems.push(`inline event handler (blocked by the CSP): ${h}`);
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.argv[2] || 'dist');
  const problems = checkDeployDir(root);
  for (const p of problems) console.error('[deploy-check] ' + p);
  if (problems.length) process.exit(1);
  console.log('[deploy-check] OK: ' + root);
}
