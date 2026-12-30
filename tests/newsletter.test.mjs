// Tests for functions/api/newsletter.js with a fake Cloudflare cache and a fake Zoho: no network.
// Run: npm run test-newsletter
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const store = new Map();
globalThis.caches = {
  default: {
    match: async (u) => (store.has(u) ? new Response(store.get(u)) : undefined),
    put: async (u, r) => { store.set(u, await r.text()); },
  },
};
let zohoCalls = 0;
let lastBody = '';
const verifyCalls = [];
globalThis.fetch = async (url, opts) => {
  if (String(url).includes('oauth')) return new Response(JSON.stringify({ access_token: 't', expires_in: 3600 }));
  if (String(url).includes('turnstile')) {
    // fake siteverify: the token text says what Cloudflare would answer
    verifyCalls.push(Object.fromEntries(new URLSearchParams(String(opts.body))));
    const token = verifyCalls.at(-1).response;
    const answers = {
      good: { success: true, hostname: 'www.starkllm.com', action: 'newsletter' },
      apex: { success: true, hostname: 'starkllm.com', action: 'newsletter' },
      'other-site': { success: true, hostname: 'evil.example', action: 'newsletter' },
      'look-alike': { success: true, hostname: 'www.starkllm.com.evil.example', action: 'newsletter' },
      'other-form': { success: true, hostname: 'www.starkllm.com', action: 'login' },
      'no-action': { success: true, hostname: 'www.starkllm.com' },
      preview: { success: true, hostname: 'x.starkllm-website.pages.dev', action: 'newsletter' },
      truthy: { success: 'yes', hostname: 'www.starkllm.com', action: 'newsletter' },
    };
    return new Response(JSON.stringify(answers[token] || { success: false, 'error-codes': ['invalid-input-response'] }));
  }
  zohoCalls++;
  lastBody = String(opts.body);
  return new Response(JSON.stringify({ status: 'success' }));
};

const nl = await import('../functions/api/newsletter.js');
const env = { ZOHO_CLIENT_ID: 'x', ZOHO_CLIENT_SECRET: 'x', ZOHO_REFRESH_TOKEN: 'x' };
const LANGS = ['en', 'zh', 'es', 'ar', 'fr', 'de', 'ja', 'tr', 'fa', 'it'];
let n = 0;

beforeEach(() => { store.clear(); nl._resetMemory(); zohoCalls = 0; verifyCalls.length = 0; });

async function send({ ip = '198.51.100.7', lang = 'en', email, origin = 'https://www.starkllm.com', headers = {}, extra = {}, e = env } = {}) {
  const fd = new FormData();
  fd.set('email', email ?? `user${n++}@example.org`);
  fd.set('lang', lang);
  for (const [k, v] of Object.entries(extra)) fd.set(k, v);
  const h = { 'cf-connecting-ip': ip, 'x-nl': '1', ...headers };
  if (origin) h.origin = origin;
  const req = new Request('https://www.starkllm.com/api/newsletter', { method: 'POST', body: fd, headers: h });
  return (await nl.onRequestPost({ request: req, env: e })).status;
}

test('one IPv6 /64 is one network: rotating addresses inside it does not reset the limit', async () => {
  const out = [];
  for (let i = 0; i < 40; i++) out.push(await send({ ip: `2001:db8:1:2::${(i + 16).toString(16)}`, lang: LANGS[i % 10] }));
  assert.equal(out.filter((s) => s === 200).length, nl.LIMITS.perNetwork.max);
  assert.equal(zohoCalls, nl.LIMITS.perNetwork.max);
  // another /64 still gets through
  assert.equal(await send({ ip: '2001:db8:1:3::1' }), 200);
});

test('IPv4 is counted per address', async () => {
  for (let i = 0; i < nl.LIMITS.perNetwork.max; i++) assert.equal(await send({ ip: '203.0.113.9' }), 200);
  assert.equal(await send({ ip: '203.0.113.9' }), 429);
  assert.equal(await send({ ip: '203.0.113.10' }), 200);
});

test('one e-mail address is limited across all language lists and networks', async () => {
  const out = [];
  for (let i = 0; i < 20; i++) out.push(await send({ ip: `2001:db8:${i + 1}::1`, lang: LANGS[i % 10], email: 'Victim@Example.org' }));
  assert.equal(out.filter((s) => s === 200).length, nl.LIMITS.perAddress.max);
  assert.equal(zohoCalls, nl.LIMITS.perAddress.max);
});

test('global limit per minute holds against many networks', async () => {
  const out = [];
  for (let i = 0; i < nl.LIMITS.global.max + 10; i++) out.push(await send({ ip: `2001:db8:${i + 1}::1` }));
  assert.equal(out.filter((s) => s === 200).length, nl.LIMITS.global.max);
});

test('a blocked try does not use up the other budgets', async () => {
  for (let i = 0; i < nl.LIMITS.perNetwork.max; i++) await send({ ip: '203.0.113.20' });
  for (let i = 0; i < 5; i++) assert.equal(await send({ ip: '203.0.113.20', email: 'later@example.org' }), 429);
  assert.equal(await send({ ip: '203.0.113.21', email: 'later@example.org' }), 200);
});

test('missing, foreign or preview Origin is refused; cross-site fetch metadata is refused', async () => {
  assert.equal(await send({ origin: '' }), 403);
  assert.equal(await send({ origin: 'https://evil.example' }), 403);
  assert.equal(await send({ origin: 'https://x.starkllm-website.pages.dev' }), 403);
  assert.equal(await send({ origin: 'https://x.starkllm-website.pages.dev', e: { ...env, NL_ALLOW_PREVIEW: '1' } }), 200);
  assert.equal(await send({ headers: { 'sec-fetch-site': 'cross-site' } }), 403);
  assert.equal(await send({ headers: { 'sec-fetch-site': 'same-origin' } }), 200);
  assert.equal(await send({ origin: 'https://starkllm.com' }), 200);
  assert.equal(zohoCalls, 3);
});

test('trap field: same answer, nothing sent', async () => {
  assert.equal(await send({ extra: { website: 'http://spam' } }), 200);
  assert.equal(zohoCalls, 0);
});

test('addresses with % or quotes are refused; + is kept', async () => {
  assert.equal(await send({ email: 'a%22b@example.org' }), 400);
  assert.equal(await send({ email: 'a"b@example.org' }), 400);
  assert.equal(await send({ email: 'a\\b@example.org' }), 400);
  assert.equal(zohoCalls, 0);
  assert.equal(await send({ email: 'name+tag@example.org' }), 200);
  assert.match(lastBody, /contactinfo=[^&]*name%252Btag/);
});

test('Turnstile is off without a secret and refuses when switched on without a valid token', async () => {
  assert.equal(await send(), 200);
  assert.equal(await send({ e: { ...env, NL_TURNSTILE: 'on' } }), 403);
  assert.equal(await send({ e: { ...env, NL_TURNSTILE: 'on', TURNSTILE_SECRET: 's' }, extra: { 'cf-turnstile-response': 'bad' } }), 403);
});

test('Turnstile is on once its secret is set, also without NL_TURNSTILE, unless NL_TURNSTILE=off', async () => {
  assert.equal(await send({ e: { ...env, TURNSTILE_SECRET: 's' } }), 403);
  assert.equal(await send({ e: { ...env, TURNSTILE_SECRET: 's' }, extra: { 'cf-turnstile-response': 'bad' } }), 403);
  assert.equal(await send({ e: { ...env, TURNSTILE_SECRET: 's', NL_TURNSTILE: 'off' } }), 200);
});

const on = { ...env, NL_TURNSTILE: 'on', TURNSTILE_SECRET: 's3' };
const withToken = (token, more = {}) => send({ e: on, extra: token === null ? {} : { 'cf-turnstile-response': token }, ...more });

test('Turnstile on: a good token from our own pages passes and is checked with secret, token and visitor address', async () => {
  assert.equal(await withToken('good', { ip: '203.0.113.77' }), 200);
  assert.equal(await withToken('apex'), 200);
  assert.equal(zohoCalls, 2);
  assert.deepEqual(verifyCalls[0], { secret: 's3', response: 'good', remoteip: '203.0.113.77' });
});

test('Turnstile on: missing, invalid, foreign-hostname and foreign-action tokens are refused with 403 "check", nothing is sent', async () => {
  assert.equal(await withToken(null), 403);
  assert.equal(await withToken(''), 403);
  assert.equal(verifyCalls.length, 0); // no token: Cloudflare is not even asked
  for (const token of ['bad', 'other-site', 'look-alike', 'other-form', 'no-action', 'truthy', 'x'.repeat(2049)]) {
    assert.equal(await withToken(token), 403, token.slice(0, 20));
  }
  assert.equal(zohoCalls, 0);
  // the answer names the reason, so the page can show its "confirm you are a person" text
  const fd = new FormData();
  fd.set('email', 'reason@example.org');
  fd.set('cf-turnstile-response', 'other-site');
  const r = await nl.onRequestPost({ env: on, request: new Request('https://www.starkllm.com/api/newsletter', { method: 'POST', body: fd, headers: { origin: 'https://www.starkllm.com', 'x-nl': '1' } }) });
  assert.deepEqual(await r.json(), { ok: false, error: 'check' });
});

test('Turnstile on: a preview hostname counts only with NL_ALLOW_PREVIEW=1', async () => {
  assert.equal(await withToken('preview'), 403);
  assert.equal(await send({ e: { ...on, NL_ALLOW_PREVIEW: '1' }, extra: { 'cf-turnstile-response': 'preview' } }), 200);
});

test('Turnstile on: a refused token uses up no sign-up budget, and the limits still hold with good tokens', async () => {
  for (let i = 0; i < 20; i++) assert.equal(await withToken('bad', { ip: '203.0.113.60', email: 'budget@example.org' }), 403);
  assert.equal(await withToken('good', { ip: '203.0.113.60', email: 'budget@example.org' }), 200);
  for (let i = 1; i < nl.LIMITS.perNetwork.max; i++) assert.equal(await withToken('good', { ip: '203.0.113.60' }), 200);
  assert.equal(await withToken('good', { ip: '203.0.113.60' }), 429);
});

test('Turnstile on: Cloudflare unreachable means refused', async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async (url, opts) => { if (String(url).includes('turnstile')) throw new Error('down'); return real(url, opts); };
  try { assert.equal(await withToken('good'), 403); } finally { globalThis.fetch = real; }
});

test('the form sends the action the endpoint expects', async () => {
  const { readFileSync } = await import('node:fs');
  const config = readFileSync(new URL('../src/config/newsletter.ts', import.meta.url), 'utf8');
  assert.equal((config.match(/turnstileAction: '([^']+)'/) || [])[1], nl.TURNSTILE_ACTION);
});

test('optional KV store is shared: a count written there is seen by a fresh instance', async () => {
  const kv = new Map();
  const NL_LIMITS = { get: async (k) => kv.get(k) ?? null, put: async (k, v) => { kv.set(k, v); } };
  const e = { ...env, NL_LIMITS };
  for (let i = 0; i < nl.LIMITS.perAddress.max; i++) assert.equal(await send({ email: 'kv@example.org', ip: `203.0.113.${40 + i}`, e }), 200);
  store.clear(); nl._resetMemory(); // another Cloudflare location: empty cache and memory
  assert.equal(await send({ email: 'kv@example.org', ip: '203.0.113.99', e }), 429);
});

test('networkOf', () => {
  assert.equal(nl.networkOf('2001:db8:1:2:ffff::9'), '2001:db8:1:2::/64');
  assert.equal(nl.networkOf('2001:DB8:1:2::1'), '2001:db8:1:2::/64');
  assert.equal(nl.networkOf('2001:db8::1'), '2001:db8:0:0::/64');
  assert.equal(nl.networkOf('::ffff:192.0.2.1'), '192.0.2.1');
  assert.equal(nl.networkOf('192.0.2.1'), '192.0.2.1');
  assert.equal(nl.networkOf(''), '');
});

test('scoped component styles reach the page direction only through :global, and a typed address is left to right', async () => {
  const { readFileSync, readdirSync } = await import('node:fs');
  const root = new URL('../src/', import.meta.url);
  const files = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.astro'));
  assert.ok(files.length > 5);
  for (const f of files) {
    const text = readFileSync(new URL(f.replace(/\\/g, '/'), root), 'utf8');
    for (const m of text.matchAll(/<style(?![^>]*is:global)[^>]*>([\s\S]*?)<\/style>/g)) {
      const css = m[1].replace(/\/\*[\s\S]*?\*\//g, '');
      // [dir] sits on <html>, outside the component: a scoped selector never matches it
      assert.doesNotMatch(css.replace(/:global\([^)]*\)/g, ''), /\[dir[=\]]|:dir\(/, `${f}: [dir=…] in a scoped style needs :global(…)`);
    }
  }
  const nl = readFileSync(new URL('components/NewsletterSignup.astro', root), 'utf8');
  assert.match(nl, /:global\(\[dir='rtl'\]\) \.nl-input:not\(:placeholder-shown\) \{ direction: ltr; text-align: left; \}/);
});

test('deploy check: a page built with a Cloudflare Turnstile test key is found, the real key is not', async () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { testKeyPages } = await import('../tools/deploy-check.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'nl-key-'));
  try {
    const page = (key) => `<html><body><form data-nl-form data-nl-sitekey="${key}"></form></body></html>`;
    writeFileSync(join(dir, 'index.html'), page('0x4AAAAAAG7f1niyB63hthBm'));
    assert.equal(testKeyPages(dir).length, 0);
    for (const key of ['1x00000000000000000000AA', '2x00000000000000000000AB', '3x00000000000000000000FF', '1x00000000000000000000BB']) {
      writeFileSync(join(dir, 'test.html'), page(key));
      assert.equal(testKeyPages(dir).length, 1, key);
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
