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
const ALLOWED_ORIGIN = /^https:\/\/((www\.)?starkllm\.com|([a-z0-9-]+\.)?starkllm-website\.pages\.dev)$/;
const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
const PER_IP_PER_10_MIN = 5;

let cachedToken = null; // { value, expires } per isolate

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}

async function accessToken(env, dc) {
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

// Best effort per-IP limit with the Cloudflare cache (works on the custom domain); a bot hitting it gets "busy".
async function overLimit(request) {
  try {
    const ip = request.headers.get('cf-connecting-ip') || '';
    if (!ip) return false;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('nl-rate:' + ip));
    const key = [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
    const slot = Math.floor(Date.now() / 600_000);
    const url = `https://rate.invalid/nl/${key}/${slot}`;
    const cache = caches.default;
    const hit = await cache.match(url);
    const count = hit ? Number(await hit.text()) || 0 : 0;
    if (count >= PER_IP_PER_10_MIN) return true;
    await cache.put(url, new Response(String(count + 1), { headers: { 'cache-control': 'max-age=600' } }));
  } catch (_) { /* no cache: no limit */ }
  return false;
}

function wantsHtml(request) {
  return !request.headers.get('x-nl') && (request.headers.get('accept') || '').includes('text/html');
}

function htmlAnswer(ok) {
  const text = ok
    ? 'Fast geschafft: Bitte bestätigen Sie die Anmeldung über den Link in der E-Mail, die wir Ihnen gerade geschickt haben. / Almost done: please confirm with the link in the e-mail we just sent you.'
    : 'Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal. / Sorry, that did not work. Please try again later.';
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width"><title>StarkLLM</title><p style="font:16px/1.5 system-ui;max-width:36em;margin:3em auto;padding:0 1em">${text}</p><p style="font:16px system-ui;max-width:36em;margin:0 auto;padding:0 1em"><a href="/">starkllm.com</a></p>`,
    { status: ok ? 200 : 503, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
}

export async function onRequestPost({ request, env }) {
  const html = wantsHtml(request);
  const answer = (status, error) => (html ? htmlAnswer(!error) : json(status, error ? { ok: false, error } : { ok: true }));

  const origin = request.headers.get('origin') || '';
  if (!ALLOWED_ORIGIN.test(origin)) return answer(403, 'origin');
  if (Number(request.headers.get('content-length') || 0) > 4096) return answer(413, 'invalid');

  let form;
  try { form = await request.formData(); } catch (_) { return answer(400, 'invalid'); }
  if (String(form.get('website') || '')) return answer(200); // trap field filled: a bot; same answer, nothing sent
  const email = String(form.get('email') || '').trim();
  const sent = String(form.get('lang') || '');
  const lang = Object.prototype.hasOwnProperty.call(LIST_KEYS, sent) ? sent : 'en';
  if (email.length > 254 || !EMAIL.test(email)) return answer(400, 'invalid');

  if (!env.ZOHO_CLIENT_ID || !env.ZOHO_CLIENT_SECRET || !env.ZOHO_REFRESH_TOKEN) {
    console.log('newsletter: not configured');
    return answer(503, 'failed');
  }
  if (await overLimit(request)) return answer(429, 'busy');

  const dc = /^(eu|com|in|com\.au|jp|ca|sa)$/.test(env.ZOHO_DC || '') ? env.ZOHO_DC : 'eu';
  try {
    const token = await accessToken(env, dc);
    const body = new URLSearchParams({
      resfmt: 'JSON',
      listkey: LIST_KEYS[lang],
      // Zoho decodes contactinfo once more, so a literal "+" (name+tag@...) would arrive as a space (code 2004)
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
