// The support endpoint (functions/api/support.js): checks the app's message by the app's rules, limits how often it
// can be used, forwards it as one plain-text mail and never logs the message or an address.
//   node --test tests/support-function.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost, onRequest, checkSupport, mailOf } from '../functions/api/support.js';

const ENV = {
  SUPPORT_TO: 'support@example.invalid', SUPPORT_FROM: 'app@example.invalid', SUPPORT_ZOHO_ACCOUNT_ID: '42',
  SUPPORT_ZOHO_REFRESH_TOKEN: 'r', ZOHO_CLIENT_ID: 'c', ZOHO_CLIENT_SECRET: 's',
};
const GOOD = { kind: 'question', message: 'How do I move my documents to a new PC?', email: 'me@example.org', language: 'de' };

function cacheMock() {
  const store = new Map();
  return {
    default: {
      match: async (u) => (store.has(u) ? new Response(store.get(u)) : undefined),
      put: async (u, r) => { store.set(u, await r.text()); },
    },
  };
}

function setup({ zohoStatus = 200 } = {}) {
  const sent = [];
  const logs = [];
  globalThis.caches = cacheMock();
  globalThis.fetch = async (url, init = {}) => {
    if (String(url).includes('/oauth/v2/token')) return new Response(JSON.stringify({ access_token: 't', expires_in: 3600 }));
    sent.push({ url: String(url), body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ status: { code: zohoStatus, description: zohoStatus === 200 ? 'success' : 'no' } }), { status: zohoStatus });
  };
  console.log = (...a) => logs.push(a.join(' '));
  return { sent, logs };
}

function post(body, headers = {}, ip = '203.0.113.7') {
  const text = typeof body === 'string' ? body : JSON.stringify(body);
  return new Request('https://www.starkllm.com/api/support', {
    method: 'POST', body: text,
    headers: { 'content-type': 'application/json', 'x-starkllm-client': 'app/2.8.1', 'cf-connecting-ip': ip, ...headers },
  });
}

test('the rules of the app: kinds, length, address for a question, language, only the listed details', () => {
  assert.ok(checkSupport(GOOD));
  assert.ok(checkSupport({ ...GOOD, kind: 'suggestion', email: '' }));
  assert.ok(checkSupport({ ...GOOD, diagnostics: { app_version: '2.8.1', desktop_app: true } }));
  for (const bad of [{ ...GOOD, kind: 'spam' }, { ...GOOD, message: 'short' }, { ...GOOD, message: 'x'.repeat(4001) },
    { ...GOOD, message: ' padded message ' }, { ...GOOD, email: '' }, { ...GOOD, email: 'a@b' }, { ...GOOD, language: 'deutsch' },
    { ...GOOD, diagnostics: { documents: 'x' } }, { ...GOOD, diagnostics: { model: 'x'.repeat(201) } }, { ...GOOD, extra: 1 }, [], null]) {
    assert.equal(checkSupport(bad), null, JSON.stringify(bad)?.slice(0, 80));
  }
});

test('a valid message becomes one plain-text mail to the support mailbox, with the reply address first', async () => {
  const { sent } = setup();
  const r = await onRequestPost({ request: post({ ...GOOD, diagnostics: { app_version: '2.8.1' } }), env: ENV });
  assert.equal(r.status, 200);
  assert.equal(sent.length, 1);
  assert.match(sent[0].url, /mail\.zoho\.eu\/api\/accounts\/42\/messages$/);
  const mail = sent[0].body;
  assert.equal(mail.toAddress, 'support@example.invalid');
  assert.equal(mail.fromAddress, 'app@example.invalid');
  assert.equal(mail.mailFormat, 'plaintext');
  assert.match(mail.subject, /^\[StarkLLM support\] Question \(de\)$/);
  assert.match(mail.content, /Reply to: me@example\.org/);
  assert.match(mail.content, /app_version: 2\.8\.1/);
});

test('control and direction characters do not reach the mail', () => {
  const m = mailOf({ ...GOOD, message: 'Hello\u0007 \u202ereversed\u202c text here', diagnostics: null });
  assert.ok(!/[\u0007\u202e\u202c]/.test(m.content));
});

test('refused: other sites, other clients, not JSON, too big, invalid; nothing is mailed', async () => {
  const { sent } = setup();
  const cases = [
    [post(GOOD, { origin: 'https://evil.example' }), 403],
    [post(GOOD, { 'x-starkllm-client': 'curl/8' }), 403],
    [post(GOOD, { 'content-type': 'text/plain' }), 415],
    [post('{"kind":', {}), 400],
    [post({ ...GOOD, email: '' }), 422],
    [post({ ...GOOD, message: 'x'.repeat(20000) }), 413],
  ];
  for (const [req, status] of cases) assert.equal((await onRequestPost({ request: req, env: ENV })).status, status);
  assert.equal(sent.length, 0);
  assert.equal((await onRequest()).status, 405);
});

test('our own site may send, the app sends without an Origin', async () => {
  setup();
  assert.equal((await onRequestPost({ request: post(GOOD, { origin: 'https://www.starkllm.com' }, '198.51.100.1'), env: ENV })).status, 200);
});

test('limits: three per address of the sender in ten minutes', async () => {
  const { sent } = setup();
  const statuses = [];
  for (let i = 0; i < 4; i++) {
    statuses.push((await onRequestPost({ request: post({ ...GOOD, email: `u${i}@example.org` }, {}, '192.0.2.9'), env: ENV })).status);
  }
  assert.deepEqual(statuses, [200, 200, 200, 429]);
  assert.equal(sent.length, 3);
});

test('limits: five per reply address in a day, from any sender', async () => {
  setup();
  const statuses = [];
  for (let i = 0; i < 6; i++) statuses.push((await onRequestPost({ request: post(GOOD, {}, `192.0.2.${100 + i}`), env: ENV })).status);
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
});

test('not configured or paused: 503 and nothing mailed; a Zoho error is 502 and logs no address or message', async () => {
  const { sent, logs } = setup({ zohoStatus: 500 });
  assert.equal((await onRequestPost({ request: post(GOOD, {}, '10.0.0.1'), env: { ...ENV, SUPPORT_TO: '' } })).status, 503);
  assert.equal((await onRequestPost({ request: post(GOOD, {}, '10.0.0.2'), env: { ...ENV, SUPPORT_PAUSED: '1' } })).status, 503);
  assert.equal(sent.length, 0);
  assert.equal((await onRequestPost({ request: post(GOOD, {}, '10.0.0.3'), env: ENV })).status, 502);
  const all = logs.join('\n');
  assert.ok(!all.includes('me@example.org') && !all.includes('new PC') && !all.includes('support@example.invalid'), all);
});
