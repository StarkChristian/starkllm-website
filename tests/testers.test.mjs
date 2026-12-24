// Tests for functions/api/testers.js with a fake Cloudflare cache, a fake Turnstile and a fake Zoho: no network.
// Run: npm run test-testers
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const store = new Map();
globalThis.caches = {
  default: {
    match: async (u) => (store.has(u) ? new Response(store.get(u)) : undefined),
    put: async (u, r) => { store.set(u, await r.text()); },
  },
};
const zoho = [];
globalThis.fetch = async (url, opts) => {
  if (String(url).includes('oauth')) return new Response(JSON.stringify({ access_token: 't', expires_in: 3600 }));
  if (String(url).includes('turnstile')) {
    const token = new URLSearchParams(String(opts.body)).get('response');
    const answers = {
      good: { success: true, hostname: 'www.starkllm.com', action: 'testers' },
      newsletter: { success: true, hostname: 'www.starkllm.com', action: 'newsletter' },
    };
    return new Response(JSON.stringify(answers[token] || { success: false }));
  }
  zoho.push(Object.fromEntries(new URLSearchParams(String(opts.body))));
  return new Response(JSON.stringify({ status: 'success' }));
};

const nl = await import('../functions/api/newsletter.js');
const tt = await import('../functions/api/testers.js');
const ANDROID = '3zaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
const IPHONE = '3zbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
const env = { ZOHO_CLIENT_ID: 'x', ZOHO_CLIENT_SECRET: 'x', ZOHO_REFRESH_TOKEN: 'x', TESTERS_LIST_ANDROID: ANDROID, TESTERS_LIST_IPHONE: IPHONE };
let n = 0;

beforeEach(() => { store.clear(); nl._resetMemory(); zoho.length = 0; });

async function send({ ip = '198.51.100.7', email, phone = 'android', consent = 'yes', lang = 'de', origin = 'https://www.starkllm.com', extra = {}, e = env, html = false } = {}) {
  const fd = new FormData();
  fd.set('email', email ?? `tester${n++}@example.org`);
  if (phone !== null) fd.set('phone', phone);
  if (consent !== null) fd.set('consent', consent);
  fd.set('lang', lang);
  for (const [k, v] of Object.entries(extra)) fd.set(k, v);
  const h = { 'cf-connecting-ip': ip, ...(html ? { accept: 'text/html' } : { 'x-nl': '1' }) };
  if (origin) h.origin = origin;
  const res = await tt.onRequestPost({ request: new Request('https://www.starkllm.com/api/testers', { method: 'POST', body: fd, headers: h }), env: e });
  return { status: res.status, body: html ? await res.text() : await res.json() };
}

test('Android sign-up goes to the Android list only, with the page language in the source', async () => {
  const r = await send({ phone: 'android', lang: 'fa' });
  assert.equal(r.status, 200);
  assert.equal(zoho.length, 1);
  assert.equal(zoho[0].listkey, ANDROID);
  assert.equal(zoho[0].source, 'starkllm.com/testers/fa');
});

test('"both" goes to both lists; iPhone to the iPhone list', async () => {
  assert.equal((await send({ phone: 'both' })).status, 200);
  assert.deepEqual(zoho.map((z) => z.listkey), [ANDROID, IPHONE]);
  zoho.length = 0;
  assert.equal((await send({ phone: 'iphone' })).status, 200);
  assert.deepEqual(zoho.map((z) => z.listkey), [IPHONE]);
});

test('without the ticked consent box nothing is sent', async () => {
  for (const consent of [null, '', 'no', 'on']) {
    const r = await send({ consent });
    assert.equal(r.status, 400);
    assert.equal(r.body.error, 'consent');
  }
  assert.equal(zoho.length, 0);
});

test('an unknown phone, a bad address or another origin is refused', async () => {
  assert.equal((await send({ phone: 'windows' })).status, 400);
  assert.equal((await send({ phone: null })).status, 400);
  assert.equal((await send({ email: 'not an address' })).status, 400);
  assert.equal((await send({ origin: 'https://evil.example' })).status, 403);
  assert.equal((await send({ origin: '' })).status, 403);
  assert.equal(zoho.length, 0);
});

test('a filled trap field answers like a sign-up and sends nothing', async () => {
  assert.equal((await send({ extra: { website: 'x' } })).status, 200);
  assert.equal(zoho.length, 0);
});

test('a missing or malformed list key answers "closed" and sends nothing', async () => {
  const r1 = await send({ phone: 'iphone', e: { ...env, TESTERS_LIST_IPHONE: '' } });
  assert.equal(r1.status, 503);
  assert.equal(r1.body.error, 'closed');
  const r2 = await send({ phone: 'both', e: { ...env, TESTERS_LIST_IPHONE: 'x&listkey=y' } });
  assert.equal(r2.status, 503);
  assert.equal(zoho.length, 0);
});

test('with Turnstile on, only a token made for this form counts', async () => {
  const on = { ...env, NL_TURNSTILE: 'on', TURNSTILE_SECRET: 's' };
  assert.equal((await send({ e: on })).status, 403);
  assert.equal((await send({ e: on, extra: { 'cf-turnstile-response': 'newsletter' } })).status, 403);
  assert.equal((await send({ e: on, extra: { 'cf-turnstile-response': 'good' } })).status, 200);
  assert.equal(zoho.length, 1);
});

test('limits per address are counted apart from the newsletter', async () => {
  const out = [];
  for (let i = 0; i < 6; i++) out.push((await send({ ip: `203.0.113.${i + 1}`, email: 'same@example.org' })).status);
  assert.equal(out.filter((s) => s === 200).length, nl.LIMITS.perAddress.max);
  assert.ok(out.includes(429));
});

test('without JavaScript the form gets a short page, also when the box is not ticked', async () => {
  const ok = await send({ html: true });
  assert.equal(ok.status, 200);
  assert.match(ok.body, /Almost done/);
  const no = await send({ html: true, consent: null });
  assert.equal(no.status, 400);
  assert.match(no.body, /tick the box/);
});

test('the newsletter page answer without JavaScript works for a failure too', async () => {
  const fd = new FormData();
  fd.set('email', 'bad');
  const req = new Request('https://www.starkllm.com/api/newsletter', { method: 'POST', body: fd, headers: { origin: 'https://www.starkllm.com', accept: 'text/html' } });
  const res = await nl.onRequestPost({ request: req, env });
  assert.equal(res.status, 503);
  assert.match(await res.text(), /did not work/);
});
