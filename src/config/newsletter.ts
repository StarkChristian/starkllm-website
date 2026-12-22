// Newsletter sign-up ("Get notified about new versions"): the ONE place for its switch and address.
// The form posts to our own endpoint /api/newsletter (functions/api/newsletter.js, a Cloudflare Pages Function on the same
// domain). That endpoint adds the address to the Zoho Campaigns list through Zoho's official API; Zoho sends the double
// opt-in confirmation mail. The page loads no Zoho script and no tracking pixel; the endpoint stores nothing.
// (Until 8 Dec 2026 the form posted straight to Zoho's weboptin.zc; Zoho silently dropped those sign-ups, see PR history.)
//
// Local preview only: PUBLIC_NEWSLETTER_FORCE=1 npm run build shows the block while it is paused (the form then sends nothing).
// Never set that variable in the release or deploy workflow.

export const NEWSLETTER = {
  /** Same-origin endpoint (functions/api/newsletter.js). */
  action: '/api/newsletter',
  /** Name of the email field the endpoint reads. */
  emailField: 'email',
  /** Cloudflare Turnstile SITE key of the widget for starkllm.com (public by design; the secret key never comes here).
   *  Empty = no widget, the form works as before. The build variable PUBLIC_TURNSTILE_SITEKEY wins over this value. */
  turnstileSiteKey: '0x4AAAAAAG7f1niyB63hthBm',
  /** Must be the same word as TURNSTILE_ACTION in functions/api/newsletter.js. */
  turnstileAction: 'newsletter',
};

/** Site key the pages are built with; '' = the form carries no Turnstile widget and loads nothing from Cloudflare's challenge host. */
export const TURNSTILE_SITEKEY = String(import.meta.env.PUBLIC_TURNSTILE_SITEKEY || NEWSLETTER.turnstileSiteKey || '').trim();
if (TURNSTILE_SITEKEY && !/^[0-9A-Za-z_-]{16,64}$/.test(TURNSTILE_SITEKEY)) {
  throw new Error('src/config/newsletter.ts: the Turnstile site key does not look like one (letters, digits, _ and - only)');
}

if (!/^\/api\/[a-z-]+$/.test(NEWSLETTER.action)) {
  throw new Error(`src/config/newsletter.ts: action must be a same-origin /api/ path, got ${NEWSLETTER.action}`);
}

/** True when the sign-up block is built into the pages. */
// Paused by the owner on 8 Dec 2026; switched on 9 Dec 2026 after a real confirmation mail arrived via /api/newsletter.
// To pause it again, set PAUSED to true (the endpoint keeps working; only the form disappears from the pages).
const PAUSED = false;
export const NEWSLETTER_ON = !PAUSED && Boolean(NEWSLETTER.action);
/** Local screenshot flag (PUBLIC_NEWSLETTER_FORCE=1): shows the block although the sign-up is paused. */
export const NEWSLETTER_FORCED = !NEWSLETTER_ON && import.meta.env.PUBLIC_NEWSLETTER_FORCE === '1';
export const NEWSLETTER_SHOW = NEWSLETTER_ON || NEWSLETTER_FORCED;
