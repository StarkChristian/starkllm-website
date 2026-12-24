// Tester sign-up endpoint: POST https://www.starkllm.com/api/testers (a Cloudflare Pages Function on the site's own domain).
// A visitor leaves an email address to be invited as a tester of the phone app: Android (Google Play test) and, later,
// iPhone (Apple TestFlight). The form (src/components/AndroidGet.astro) needs a ticked consent box; the address goes to a
// Zoho Campaigns list per phone through Zoho's official API (listsubscribe), and Zoho sends its double opt-in
// confirmation mail. Nothing is stored here and the address is never logged. The owner exports the confirmed addresses
// from Zoho into the tester list of Google Play Console or App Store Connect by hand.
//
// Uses the newsletter's Zoho access and checks (functions/api/newsletter.js): the same secrets ZOHO_CLIENT_ID,
// ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN, the same Turnstile switch (NL_TURNSTILE, TURNSTILE_SECRET, action "testers"),
// the same origin check and limits, counted apart from the newsletter.
// Plain variables (Cloudflare Pages project, set by the owner): the API list keys of the two Zoho lists,
//   TESTERS_LIST_ANDROID and TESTERS_LIST_IPHONE. While one is missing, a sign-up for that phone answers "closed".
import {
  ALLOWED_ORIGIN, PREVIEW_ORIGIN, EMAIL, LIMITS, json, accessToken, overLimit, turnstileOk, wantsHtml,
} from './newsletter.js';

export const TURNSTILE_ACTION = 'testers';
const PHONES = { android: ['TESTERS_LIST_ANDROID'], iphone: ['TESTERS_LIST_IPHONE'], both: ['TESTERS_LIST_ANDROID', 'TESTERS_LIST_IPHONE'] };
const LANGS = new Set(['en', 'de', 'es', 'fr', 'it', 'pt', 'tr', 'zh', 'ja', 'ar', 'fa']);
const LIST_KEY = /^[0-9a-z]{20,80}$/;

function htmlAnswer(ok, error) {
  const text = ok
    ? 'Fast geschafft: Bitte bestätigen Sie die Anmeldung über den Link in der E-Mail, die wir Ihnen gerade geschickt haben. / Almost done: please confirm with the link in the e-mail we just sent you.'
    : error === 'consent'
    ? 'Bitte setzen Sie das Häkchen, damit wir Ihnen schreiben dürfen. / Please tick the box, so we may write to you.'
    : error === 'check'
    ? 'Bitte bestätigen Sie, dass Sie ein Mensch sind: Schalten Sie dafür JavaScript ein und versuchen Sie es noch einmal. / Please confirm you are a person: switch on JavaScript for this and try again.'
    : 'Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal. / Sorry, that did not work. Please try again later.';
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width"><title>StarkLLM</title><p style="font:16px/1.5 system-ui;max-width:36em;margin:3em auto;padding:0 1em">${text}</p><p style="font:16px system-ui;max-width:36em;margin:0 auto;padding:0 1em"><a href="/phone">starkllm.com</a></p>`,
    { status: ok ? 200 : 400, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
}

export async function onRequestPost({ request, env }) {
  const html = wantsHtml(request);
  const answer = (status, error) => (html ? htmlAnswer(!error, error) : json(status, error ? { ok: false, error } : { ok: true }));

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
  if (email.length > 254 || !EMAIL.test(email)) return answer(400, 'invalid');
  // the consent box is required: without it nothing is sent anywhere
  if (String(form.get('consent') || '') !== 'yes') return answer(400, 'consent');
  const phone = String(form.get('phone') || '');
  if (!Object.prototype.hasOwnProperty.call(PHONES, phone)) return answer(400, 'invalid');
  const sent = String(form.get('lang') || '');
  const lang = LANGS.has(sent) ? sent : 'en';

  const keys = PHONES[phone].map((name) => String(env[name] || ''));
  if (keys.some((k) => !LIST_KEY.test(k))) return answer(503, 'closed');
  if (!env.ZOHO_CLIENT_ID || !env.ZOHO_CLIENT_SECRET || !env.ZOHO_REFRESH_TOKEN) {
    console.log('testers: not configured');
    return answer(503, 'closed');
  }
  if (!(await turnstileOk(env, form, request, TURNSTILE_ACTION))) return answer(403, 'check');
  if (await overLimit(request, env, email, 'tt', LIMITS)) return answer(429, 'busy');

  const dc = /^(eu|com|in|com\.au|jp|ca|sa)$/.test(env.ZOHO_DC || '') ? env.ZOHO_DC : 'eu';
  try {
    const token = await accessToken(env, dc);
    for (const listkey of keys) {
      const body = new URLSearchParams({
        resfmt: 'JSON',
        listkey,
        // the same encoding as the newsletter: Zoho decodes contactinfo once more, so "+" must arrive as %2B
        contactinfo: JSON.stringify({ 'Contact Email': email.replace(/\+/g, '%2B') }),
        source: `starkllm.com/testers/${lang}`,
      });
      const r = await fetch(`https://campaigns.zoho.${dc}/api/v1.1/json/listsubscribe`, {
        method: 'POST', body, headers: { Authorization: `Zoho-oauthtoken ${token}` },
      });
      const data = await r.json().catch(() => ({}));
      if (!(r.ok && data.status === 'success')) {
        console.log('testers: zoho', r.status, data.code || '', String(data.message || '').replace(/\S+@\S+/g, '<address>').slice(0, 200));
        return answer(502, 'failed');
      }
    }
    return answer(200);
  } catch (e) {
    console.log('testers: error', String(e && e.message || e).replace(/\S+@\S+/g, '<address>').slice(0, 200));
    return answer(502, 'failed');
  }
}

export async function onRequest() {
  return json(405, { ok: false, error: 'method' });
}
