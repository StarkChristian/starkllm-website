// Checks a folder that is about to go live (dist/ after the build, or the gh-pages checkout before the push):
//   node tools/deploy-check.mjs <folder>
// Stops with exit code 1 when the newsletter endpoint is missing or differs from the source, when _headers is missing or
// still has its placeholder, when a header line is longer than Cloudflare's 2,000 characters, or when a page has an inline
// script whose hash is not in the CSP (the browser would block it) or an inline event handler, or when a page was
// built with one of Cloudflare's Turnstile test keys, or when the hero of a first page shows another version than the
// release in src/data/release.json (heroVersionProblems).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inlineScripts, htmlFiles } from './inline-scripts.mjs';

const lf = (t) => t.replace(/\r\n?/g, '\n'); // checkouts differ only in line endings

export const TURNSTILE_HOST = 'https://challenges.cloudflare.com';
/** True when a built page carries the newsletter form with a Turnstile site key (src/components/NewsletterSignup.astro). */
export function hasTurnstile(root) {
  return htmlFiles(root).some((f) => /\sdata-nl-sitekey="[^"]+"/.test(fs.readFileSync(f, 'utf8')));
}

/** Pages built with one of Cloudflare's public test keys (1x…, 2x…, 3x…): the widget then shows a red "for testing only" line.
 *  Fine for a local look at the markup, never for the live site, so only the command-line check below refuses it. */
export function testKeyPages(root) {
  return htmlFiles(root).filter((f) => /\sdata-nl-sitekey="[1-3]x0{10,}[0-9A-Za-z]*"/.test(fs.readFileSync(f, 'utf8')));
}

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
  // Turnstile: the challenge host is allowed exactly when the pages carry the widget, for scripts and frames only
  const widget = hasTurnstile(root);
  const allowed = (name) => new RegExp(`(?:^|;)\\s*${name}\\s[^;]*${TURNSTILE_HOST.replace(/[.]/g, '\\.')}(?:\\s|;|$)`).test(csp);
  if (widget && !(allowed('script-src') && allowed('frame-src'))) problems.push(`pages carry the Turnstile widget but the CSP does not allow ${TURNSTILE_HOST} in script-src and frame-src`);
  if (!widget && csp.includes('challenges.cloudflare.com')) problems.push('the CSP allows challenges.cloudflare.com although no page carries the Turnstile widget');
  if (csp.split('challenges.cloudflare.com').length - 1 > 2) problems.push('the CSP names challenges.cloudflare.com more often than script-src and frame-src need');
  const { hashes, handlers } = inlineScripts(root);
  for (const [h, page] of hashes) if (!csp.includes(`'${h}'`)) problems.push(`inline script on ${page} is not in the CSP (${h})`);
  for (const h of handlers.slice(0, 20)) problems.push(`inline event handler (blocked by the CSP): ${h}`);
  // the release the site was built for: src/data/release.json (written by tools/fetch_release.mjs before every build)
  const relFile = new URL('../src/data/release.json', import.meta.url);
  if (!fs.existsSync(relFile)) problems.push('src/data/release.json is missing: the hero version cannot be checked (run npm run build)');
  else problems.push(...heroVersionProblems(root, JSON.parse(fs.readFileSync(relFile, 'utf8')).version));
  return problems;
}

/** The hero of the first page in every language shows the release the site offers (src/data/release.json) and no
 *  other version: its badge says "v<version>" and links to that version's changelog entry. Returns the problems. */
export function heroVersionProblems(root, version) {
  const problems = [];
  const homes = [path.join(root, 'index.html'), ...fs.readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(root, d.name, 'index.html')) && /^[a-z]{2}$/.test(d.name))
    .map((d) => path.join(root, d.name, 'index.html'))].filter((f) => fs.existsSync(f));
  if (!homes.length) return ['no first page (index.html) found'];
  const fa = (s) => s.replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/٫/g, '.');
  const anchor = '#v' + version.replace(/\./g, '-');
  for (const f of homes) {
    const page = path.relative(root, f);
    const html = fs.readFileSync(f, 'utf8');
    const at = html.search(/<section[^>]*\sdata-hero[\s>]/);
    if (at < 0) { problems.push(`${page}: no hero (<section data-hero>)`); continue; }
    const hero = html.slice(at, html.indexOf('</section>', at));
    const badge = hero.match(/<bdi[^>]*data-hero-version[^>]*>([^<]*)<\/bdi>/);
    if (!badge) problems.push(`${page}: the hero has no version badge (data-hero-version)`);
    else if (badge[1].trim() !== 'v' + version) problems.push(`${page}: the hero badge says "${badge[1].trim()}", the release is v${version}`);
    const link = hero.match(/<a[^>]*href="[^"]*changelog(#[^"]*)"[^>]*>\s*<b>\s*<bdi[^>]*data-hero-version/);
    if (badge && (!link || link[1] !== anchor)) problems.push(`${page}: the hero badge does not link to the changelog entry ${anchor}`);
    // visible text only; the licence name "Apache 2.0" is not a StarkLLM version
    const text = fa(hero.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ')).replace(/Apache\s+2\.0/g, 'Apache');
    for (const m of text.matchAll(/(?<![\d.])v?(\d+\.\d+(?:\.\d+)?)(?![\d.])/g)) {
      if (m[1] !== version && !version.startsWith(m[1] + '.')) problems.push(`${page}: the hero shows version ${m[0]}, the release is ${version}`);
      else if (m[1] !== version) problems.push(`${page}: the hero shows the short version ${m[0]}, the release is ${version}`);
    }
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.argv[2] || 'dist');
  const problems = checkDeployDir(root);
  const testKey = testKeyPages(root);
  if (testKey.length) problems.push(`${testKey.length} page(s) carry a Cloudflare Turnstile TEST site key (e.g. ${path.relative(root, testKey[0])}): build without PUBLIC_TURNSTILE_SITEKEY`);
  for (const p of problems) console.error('[deploy-check] ' + p);
  if (problems.length) process.exit(1);
  console.log('[deploy-check] OK: ' + root);
}
