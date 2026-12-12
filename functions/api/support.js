// Support and suggestion endpoint of the StarkLLM app: POST https://www.starkllm.com/api/support (a Cloudflare Pages
// Function). The app's help sends a question to support, or a suggestion, exactly as its form showed it to the user
// (StarkLLM repository: frontend/src/components/SupportForm.jsx, backend/app/api/help.py); this function checks it and
// forwards it as a plain-text mail to the support mailbox through the Zoho Mail API. Nothing is stored here; the
// message, the address and the details are never logged.
//
// Secrets (Cloudflare Pages project starkllm-website, set by the owner, never in git, never in a log):
//   SUPPORT_TO                  the support mailbox the messages go to
//   SUPPORT_FROM                the sending address (an address of the Zoho Mail account below)
//   SUPPORT_ZOHO_ACCOUNT_ID     the Zoho Mail account id of SUPPORT_FROM
//   SUPPORT_ZOHO_REFRESH_TOKEN  Zoho "Self Client" refresh token with the scope ZohoMail.messages.CREATE
//   SUPPORT_ZOHO_CLIENT_ID, SUPPORT_ZOHO_CLIENT_SECRET   (optional: the newsletter's ZOHO_CLIENT_ID / _SECRET are used
//                                                         when these are not set)
// Plain variables: ZOHO_DC (default: eu), SUPPORT_PAUSED=1 turns the endpoint off (503, the app says "try later").

const ALLOWED_ORIGIN = /^https:\/\/((www\.)?starkllm\.com|([a-z0-9-]+\.)?starkllm-website\.pages\.dev)$/;
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const KINDS = ['question', 'suggestion'];
const DIAGNOSTIC_KEYS = ['app_version', 'platform', 'desktop_app', 'ui_language', 'privacy_level', 'model'];
const MIN_MESSAGE = 10;
const MAX_MESSAGE = 4000;
const MAX_BODY = 16 * 1024;
const PER_IP_PER_10_MIN = 3;
const PER_ADDRESS_PER_DAY = 5;
const ALL_PER_DAY = 300;         // per Cloudflare location: a flood never fills the mailbox

let cachedToken = null; // { value, expires } per isolate

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}

/** The message as the app sends it, checked by the same rules as the app and its engine; null when it is not valid. */
export function checkSupport(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const allowed = new Set(['kind', 'message', 'email', 'language', 'diagnostics']);
  if (Object.keys(body).some((k) => !allowed.has(k))) return null;
  const { kind, message, email = '', language, diagnostics } = body;
  if (!KINDS.includes(kind)) return null;
  if (typeof message !== 'string' || message.trim() !== message) return null;
  if (message.length < MIN_MESSAGE || message.length > MAX_MESSAGE) return null;
  if (typeof email !== 'string' || (email && (email.length > 254 || !EMAIL.test(email)))) return null;
  if (kind === 'question' && !email) return null;
  if (typeof language !== 'string' || !/^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(language)) return null;
  let details = null;
  if (diagnostics !== undefined) {
    if (!diagnostics || typeof diagnostics !== 'object' || Array.isArray(diagnostics)) return null;
    details = {};
    for (const [k, v] of Object.entries(diagnostics)) {
      if (!DIAGNOSTIC_KEYS.includes(k)) return null;
      if (!['string', 'number', 'boolean'].includes(typeof v) || String(v).length > 200) return null;
      details[k] = v;
    }
  }
  return { kind, message, email, language, diagnostics: details };
}

// Control characters other than line breaks and tabs are removed from what goes into the mail.
const clean = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '');

/** The mail to the support mailbox: plain text, the user's address first so support can answer it. */
export function mailOf(m) {
  const what = m.kind === 'question' ? 'Question' : 'Suggestion';
  const lines = [
    `${what} from the StarkLLM app`,
    `Reply to: ${m.email || '(no address given)'}`,
    `Language: ${m.language}`,
    '',
    clean(m.message),
  ];
  if (m.diagnostics) {
    lines.push('', 'Technical details (the user chose to add them):');
    for (const k of DIAGNOSTIC_KEYS) if (k in m.diagnostics) lines.push(`  ${k}: ${clean(m.diagnostics[k])}`);
  }
  lines.push('', '-- sent through the help of the StarkLLM app (www.starkllm.com/api/support)');
  return {
    subject: `[StarkLLM ${m.kind === 'question' ? 'support' : 'suggestion'}] ${what} (${m.language})`,
    content: lines.join('\n'),
  };
}

async function key(prefix, value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${prefix}:${value}`));
  return [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Best effort limits with the Cloudflare cache (per location, like the newsletter's): the address of the sender and the
// reply address are only kept as part of a hash, for at most a day.
async function overLimit(name, value, max, seconds) {
  try {
    const slot = Math.floor(Date.now() / (seconds * 1000));
    const url = `https://rate.invalid/support/${name}/${await key(name, value)}/${slot}`;
    const cache = caches.default;
    const hit = await cache.match(url);
    const count = hit ? Number(await hit.text()) || 0 : 0;
    if (count >= max) return true;
    await cache.put(url, new Response(String(count + 1), { headers: { 'cache-control': `max-age=${seconds}` } }));
  } catch (_) { /* no cache: no limit */ }
  return false;
}

async function accessToken(env, dc) {
  const now = Date.now();
  if (cachedToken && cachedToken.expires > now + 60_000) return cachedToken.value;
  const body = new URLSearchParams({
    refresh_token: env.SUPPORT_ZOHO_REFRESH_TOKEN,
    client_id: env.SUPPORT_ZOHO_CLIENT_ID || env.ZOHO_CLIENT_ID,
    client_secret: env.SUPPORT_ZOHO_CLIENT_SECRET || env.ZOHO_CLIENT_SECRET,
    grant_type: 'refresh_token',
  });
  const r = await fetch(`https://accounts.zoho.${dc}/oauth/v2/token`, { method: 'POST', body });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.access_token) throw new Error(`token: http ${r.status} ${data.error || ''}`);
  cachedToken = { value: data.access_token, expires: now + (Number(data.expires_in) || 3600) * 1000 };
  return cachedToken.value;
}

function configured(env) {
  return Boolean(env.SUPPORT_TO && env.SUPPORT_FROM && env.SUPPORT_ZOHO_ACCOUNT_ID && env.SUPPORT_ZOHO_REFRESH_TOKEN
    && (env.SUPPORT_ZOHO_CLIENT_ID || env.ZOHO_CLIENT_ID) && (env.SUPPORT_ZOHO_CLIENT_SECRET || env.ZOHO_CLIENT_SECRET));
}

const scrub = (s) => String(s || '').replace(/\S+@\S+/g, '<address>').slice(0, 200);

export async function onRequestPost({ request, env }) {
  // The app's engine sends no Origin; a page may only send from our own site (no other site can post in a visitor's name).
  const origin = request.headers.get('origin');
  if (origin !== null && !ALLOWED_ORIGIN.test(origin)) return json(403, { ok: false, error: 'origin' });
  if (!/^app\/[\w.+-]{1,40}$/.test(request.headers.get('x-starkllm-client') || '')) return json(403, { ok: false, error: 'client' });
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) return json(415, { ok: false, error: 'invalid' });
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) return json(413, { ok: false, error: 'invalid' });

  let text;
  try { text = await request.text(); } catch (_) { return json(400, { ok: false, error: 'invalid' }); }
  if (text.length > MAX_BODY) return json(413, { ok: false, error: 'invalid' });
  let body;
  try { body = JSON.parse(text); } catch (_) { return json(400, { ok: false, error: 'invalid' }); }
  const m = checkSupport(body);
  if (!m) return json(422, { ok: false, error: 'invalid' });

  if (env.SUPPORT_PAUSED === '1') return json(503, { ok: false, error: 'paused' });
  if (!configured(env)) {
    console.log('support: not configured');
    return json(503, { ok: false, error: 'failed' });
  }
  const ip = request.headers.get('cf-connecting-ip') || '';
  if (ip && await overLimit('ip', ip, PER_IP_PER_10_MIN, 600)) return json(429, { ok: false, error: 'busy' });
  if (m.email && await overLimit('to', m.email.toLowerCase(), PER_ADDRESS_PER_DAY, 86400)) return json(429, { ok: false, error: 'busy' });
  if (await overLimit('all', 'all', ALL_PER_DAY, 86400)) return json(429, { ok: false, error: 'busy' });

  const dc = /^(eu|com|in|com\.au|jp|ca|sa)$/.test(env.ZOHO_DC || '') ? env.ZOHO_DC : 'eu';
  const mail = mailOf(m);
  try {
    const token = await accessToken(env, dc);
    const r = await fetch(`https://mail.zoho.${dc}/api/accounts/${encodeURIComponent(env.SUPPORT_ZOHO_ACCOUNT_ID)}/messages`, {
      method: 'POST',
      headers: { Authorization: `Zoho-oauthtoken ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fromAddress: env.SUPPORT_FROM, toAddress: env.SUPPORT_TO, subject: mail.subject, content: mail.content,
        mailFormat: 'plaintext', askReceipt: 'no',
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (r.ok && (data.status?.code === 200 || data.status?.code === undefined)) return json(200, { ok: true });
    // Zoho's status only (it does not contain the message); addresses are masked anyway
    console.log('support: zoho', r.status, data.status?.code || '', scrub(data.status?.description || data.data?.errorCode));
    if (r.status === 401) cachedToken = null;
    return json(502, { ok: false, error: 'failed' });
  } catch (e) {
    console.log('support: error', scrub(e && e.message || e));
    return json(502, { ok: false, error: 'failed' });
  }
}

export async function onRequest() {
  return json(405, { ok: false, error: 'method' });
}
