// Newsletter sign-up endpoint: POST https://www.starkllm.com/api/newsletter (a Cloudflare Pages Function, same origin as the
// site, so the page loads no third-party script). It adds the address to the Zoho Campaigns list through Zoho's official API
// (listsubscribe); Zoho then sends its double opt-in confirmation mail. Nothing is stored here and the address is never logged.
//
// Secrets (Cloudflare Pages project starkllm-website, set by the owner with tools/newsletter-zoho-key.sh, never in git):
//   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN  (Zoho API console, EU, "Self Client", scope ZohoCampaigns.contact.UPDATE)
// Optional plain variable: ZOHO_DC (default: eu).

// One Zoho list per site language (owner, 9 Dec 2026: every subscriber gets the mails in the language of the page they
// signed up on). API list keys (not the form's zcld digest, which the API rejects with code 2501). "de" is the first list,
// "StarkLLM updates", which also holds the sign-ups from before the split. An unknown or missing language goes to English.
const LIST_KEYS = {
  en: '3zfc8bb08c5ae74bf54a0112c753af52cfef9a9b1bdd60136fb5c3e4dc4f96d274',
  zh: '3zfc8bb08c5ae74bf54a0112c753af52cf07550377a5b427588726b0843814a83f',
  es: '3zfc8bb08c5ae74bf54a0112c753af52cf1ceaaa65381649fdf7152c53b6ca130b',
  ar: '3zfc8bb08c5ae74bf54a0112c753af52cfaeb48f1576f9599ecf6e3c0c6f516e4e',
  fr: '3zfc8bb08c5ae74bf54a0112c753af52cf914224a818c3f5a319cc138d32b7cc9b',
  de: '3zfc8bb08c5ae74bf54a0112c753af52cfb6c8ca573de3205c2806846bcb8bcdfa',
  ja: '3zfc8bb08c5ae74bf54a0112c753af52cf272a7b9520082779b49fa9908e202042',
  tr: '3zfc8bb08c5ae74bf54a0112c753af52cfcd2dd176c7a28731480c94bee11f329a',
  fa: '3zfc8bb08c5ae74bf54a0112c753af52cfab4d8ee89b6cc66ccf227642d4a6312b',
  it: '3zfc8bb08c5ae74bf54a0112c753af52cf266e0e3c5e6454824644e3365b80fc93',
};
// Production origins only. Branch previews on *.pages.dev are accepted only with the plain variable NL_ALLOW_PREVIEW=1.
export const ALLOWED_ORIGIN = /^https:\/\/(www\.)?starkllm\.com$/;
export const PREVIEW_ORIGIN = /^https:\/\/([a-z0-9-]+\.)?starkllm-website\.pages\.dev$/;
// Plain ASCII addresses only: no "%" (Zoho decodes contactinfo once more), no quotes, no backslash, no control characters.
// An internationalised domain can be typed in its xn-- form.
export const EMAIL = /^[A-Za-z0-9._+-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,63}$/;

// Sign-up limits. A real visitor signs up once; these numbers are far above that and far below what a flood needs.
export const LIMITS = {
  perNetwork: { max: 5, windowMs: 10 * 60_000 },   // per IPv4 address or per IPv6 /64 (one home line), 10 minutes
  perAddress: { max: 2, windowMs: 24 * 3600_000 }, // per e-mail address, all ten language lists together, 24 hours
  global: { max: 30, windowMs: 60_000 },            // all sign-ups together, per minute
};

let cachedToken = null; // { value, expires } per isolate

export function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}

export async function accessToken(env, dc) {
  const now = Date.now();
  if (cachedToken && cachedToken.expires > now + 60_000) return cachedToken.value;
  const body = new URLSearchParams({
    refresh_token: env.ZOHO_REFRESH_TOKEN, client_id: env.ZOHO_CLIENT_ID, client_secret: env.ZOHO_CLIENT_SECRET,
    grant_type: 'refresh_token',
  });
  const r = await fetch(`https://accounts.zoho.${dc}/oauth/v2/token`, { method: 'POST', body });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.access_token) throw new Error(`token: http ${r.status} ${data.error || ''}`);
  cachedToken = { value: data.access_token, expires: now + (Number(data.expires_in) || 3600) * 1000 };
  return cachedToken.value;
}

// The network a request comes from: the IPv4 address itself, or the first 64 bits of an IPv6 address (a home line gets a
// whole /64, so counting single IPv6 addresses would count nothing). IPv4-mapped IPv6 counts as IPv4.
export function networkOf(ip) {
  ip = String(ip || '').trim().toLowerCase();
  if (!ip) return '';
  const mapped = ip.match(/^(?:0{0,4}:){0,5}(?::|0{0,4}:)?ffff:(\d{1,3}(?:\.\d{1,3}){3})$/) || ip.match(/^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (mapped) return mapped[1];
  if (!ip.includes(':')) return ip;
  ip = ip.replace(/%.*$/, '');
  if (/\d+\.\d+\.\d+\.\d+$/.test(ip)) ip = ip.replace(/:\d+\.\d+\.\d+\.\d+$/, ':0:0'); // embedded IPv4 lies in the last 32 bits
  const [head, tail] = ip.includes('::') ? ip.split('::') : [ip, null];
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const groups = tail === null ? h : [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t];
  return groups.slice(0, 4).map((g) => (parseInt(g, 16) || 0).toString(16)).join(':') + '::/64';
}

async function hashKey(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Counters. Three stores, the highest count wins:
//  - memory: this worker instance only (lost when Cloudflare recycles it);
//  - caches.default: one Cloudflare location, works on the custom domain only, not shared between locations;
//  - Workers KV, only if the owner binds a namespace as NL_LIMITS: shared by all locations, but eventually consistent
//    (a few seconds to a minute between locations) and the free plan allows 1,000 writes a day.
// None is atomic, so a burst of parallel requests can pass a few more than the limit. Keys are hashes; no address or IP is
// stored in clear, and every entry expires with its window.
const memory = new Map();
export function _resetMemory() { memory.clear(); }

async function readCount(env, url, kvKey) {
  const now = Date.now();
  let count = 0;
  const m = memory.get(url);
  if (m && m.expires > now) count = m.count;
  try {
    const hit = await caches.default.match(url);
    if (hit) count = Math.max(count, Number(await hit.text()) || 0);
  } catch { /* no cache here */ }
  if (env.NL_LIMITS) {
    try { count = Math.max(count, Number(await env.NL_LIMITS.get(kvKey)) || 0); } catch { /* KV down: other stores */ }
  }
  return count;
}

async function writeCount(env, url, kvKey, count, windowMs) {
  const ttl = Math.ceil(windowMs / 1000);
  memory.set(url, { count, expires: Date.now() + windowMs });
  if (memory.size > 5000) for (const [k, v] of memory) if (v.expires <= Date.now()) memory.delete(k);
  try {
    await caches.default.put(url, new Response(String(count), { headers: { 'cache-control': `max-age=${ttl}` } }));
  } catch { /* no cache here */ }
  if (env.NL_LIMITS) {
    try { await env.NL_LIMITS.put(kvKey, String(count), { expirationTtl: Math.max(60, ttl) }); } catch { /* KV quota */ }
  }
}

// Checks all limits first and counts only when every one has room, so a blocked try does not use up another budget.
// scope keeps the counters of each form apart (the tester sign-up, functions/api/testers.js, counts as 'tt').
export async function overLimit(request, env, email, scope = 'nl', limits = LIMITS) {
  const now = Date.now();
  const net = networkOf(request.headers.get('cf-connecting-ip'));
  const checks = [['global', 'all', limits.global], ['addr', email.toLowerCase(), limits.perAddress]];
  if (net) checks.push(['net', net, limits.perNetwork]);
  const rows = [];
  for (const [kind, id, limit] of checks) {
    const slot = Math.floor(now / limit.windowMs);
    const key = await hashKey(`${scope}-${kind}:${id}`);
    const url = `https://rate.invalid/${scope}/${kind}/${key}/${slot}`;
    const kvKey = `${scope}:${kind}:${key}:${slot}`;
    const count = await readCount(env, url, kvKey);
    if (count >= limit.max) return true;
    rows.push([url, kvKey, count, limit.windowMs]);
  }
  for (const [url, kvKey, count, windowMs] of rows) await writeCount(env, url, kvKey, count + 1, windowMs);
  return false;
}

// Cloudflare Turnstile ("are you a person" check of the sign-up form). OFF until the plain variable NL_TURNSTILE=on is set
// in the Pages project; it then needs the secret TURNSTILE_SECRET. The form sends the token as cf-turnstile-response
// (src/components/NewsletterSignup.astro, built in when the site has a site key). A token counts only when Cloudflare says
// it was made on our own pages (hostname) for this form (action); each token works once and for five minutes.
export const TURNSTILE_ACTION = 'newsletter';
const TURNSTILE_HOSTS = /^(www\.)?starkllm\.com$/;
const TURNSTILE_PREVIEW_HOSTS = /^([a-z0-9-]+\.)?starkllm-website\.pages\.dev$/;
export async function turnstileOk(env, form, request, action = TURNSTILE_ACTION) {
  if (env.NL_TURNSTILE !== 'on') return true;
  if (!env.TURNSTILE_SECRET) return false;
  const token = String(form.get('cf-turnstile-response') || '');
  if (!token || token.length > 2048) return false;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token });
  const ip = request.headers.get('cf-connecting-ip');
  if (ip) body.set('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || data.success !== true) return false;
    const host = String(data.hostname || '').toLowerCase();
    const okHost = TURNSTILE_HOSTS.test(host) || (env.NL_ALLOW_PREVIEW === '1' && TURNSTILE_PREVIEW_HOSTS.test(host));
    return okHost && data.action === action;
  } catch {
    return false;
  }
}

export function wantsHtml(request) {
  return !request.headers.get('x-nl') && (request.headers.get('accept') || '').includes('text/html');
}

function htmlAnswer(ok, error) {
  const text = ok
    ? 'Fast geschafft: Bitte bestätigen Sie die Anmeldung über den Link in der E-Mail, die wir Ihnen gerade geschickt haben. / Almost done: please confirm with the link in the e-mail we just sent you.'
    : error === 'check'
    ? 'Bitte bestätigen Sie, dass Sie ein Mensch sind: Schalten Sie dafür JavaScript ein und versuchen Sie es noch einmal. / Please confirm you are a person: switch on JavaScript for this and try again.'
    : 'Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal. / Sorry, that did not work. Please try again later.';
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width"><title>StarkLLM</title><p style="font:16px/1.5 system-ui;max-width:36em;margin:3em auto;padding:0 1em">${text}</p><p style="font:16px system-ui;max-width:36em;margin:0 auto;padding:0 1em"><a href="/">starkllm.com</a></p>`,
    { status: ok ? 200 : 503, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
}

export async function onRequestPost({ request, env }) {
  const html = wantsHtml(request);
  const answer = (status, error) => (html ? htmlAnswer(!error, error) : json(status, error ? { ok: false, error } : { ok: true }));

  // Browsers send Origin with every POST, also from our own page; a request without it is not from the form.
  const origin = request.headers.get('origin') || '';
  const okOrigin = ALLOWED_ORIGIN.test(origin) || (env.NL_ALLOW_PREVIEW === '1' && PREVIEW_ORIGIN.test(origin));
  if (!okOrigin) return answer(403, 'origin');
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return answer(403, 'origin');
  if (Number(request.headers.get('content-length') || 0) > 4096) return answer(413, 'invalid');

  let form;
  try { form = await request.formData(); } catch { return answer(400, 'invalid'); }
  if (String(form.get('website') || '')) return answer(200); // trap field filled: a bot; same answer, nothing sent
  const email = String(form.get('email') || '').trim();
  const sent = String(form.get('lang') || '');
  const lang = Object.prototype.hasOwnProperty.call(LIST_KEYS, sent) ? sent : 'en';
  if (email.length > 254 || !EMAIL.test(email)) return answer(400, 'invalid');

  if (!env.ZOHO_CLIENT_ID || !env.ZOHO_CLIENT_SECRET || !env.ZOHO_REFRESH_TOKEN) {
    console.log('newsletter: not configured');
    return answer(503, 'failed');
  }
  if (!(await turnstileOk(env, form, request))) return answer(403, 'check');
  if (await overLimit(request, env, email)) return answer(429, 'busy');

  const dc = /^(eu|com|in|com\.au|jp|ca|sa)$/.test(env.ZOHO_DC || '') ? env.ZOHO_DC : 'eu';
  try {
    const token = await accessToken(env, dc);
    const body = new URLSearchParams({
      resfmt: 'JSON',
      listkey: LIST_KEYS[lang],
      // Zoho decodes contactinfo once more, so a literal "+" (name+tag@...) would arrive as a space (code 2004); "%" never
      // gets here (EMAIL rejects it), so this is the only character that needs it
      contactinfo: JSON.stringify({ 'Contact Email': email.replace(/\+/g, '%2B') }),
      source: `starkllm.com/${lang}`,
    });
    const r = await fetch(`https://campaigns.zoho.${dc}/api/v1.1/json/listsubscribe`, {
      method: 'POST', body, headers: { Authorization: `Zoho-oauthtoken ${token}` },
    });
    const data = await r.json().catch(() => ({}));
    if (r.ok && data.status === 'success') return answer(200);
    // log Zoho's code and message only (they do not contain the address)
    console.log('newsletter: zoho', r.status, data.code || '', String(data.message || '').replace(/\S+@\S+/g, '<address>').slice(0, 200));
    if (r.status === 401) cachedToken = null;
    return answer(502, 'failed');
  } catch (e) {
    console.log('newsletter: error', String(e && e.message || e).replace(/\S+@\S+/g, '<address>').slice(0, 200));
    return answer(502, 'failed');
  }
}

export async function onRequest() {
  return json(405, { ok: false, error: 'method' });
}
