// Tester sign-up and Android app file (phone page, src/components/AndroidGet.astro): the ONE place for their switches.
// The form posts to our own endpoint /api/testers (functions/api/testers.js, a Cloudflare Pages Function on the same domain),
// which adds the address to a Zoho Campaigns list per phone (double opt-in: Zoho sends the confirmation mail). The page
// loads no Zoho script; the endpoint stores nothing. The "are you a person" check uses the newsletter's Turnstile site key.

export const TESTERS = {
  /** Same-origin endpoint (functions/api/testers.js). */
  action: '/api/testers',
  /** Must be the same word as TURNSTILE_ACTION in functions/api/testers.js. */
  turnstileAction: 'testers',
  /** Public Google Play page of the app, once it is public. Empty = no Play button (the app is in a closed test). */
  playUrl: '',
};

if (!/^\/api\/[a-z-]+$/.test(TESTERS.action)) {
  throw new Error(`src/config/testers.ts: action must be a same-origin /api/ path, got ${TESTERS.action}`);
}
if (TESTERS.playUrl && !/^https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.starkllm\.app$/.test(TESTERS.playUrl)) {
  throw new Error('src/config/testers.ts: playUrl must be the Google Play page of com.starkllm.app');
}

/** True when the tester sign-up is built into the phone page. Owner's OK first: set PAUSED to false only for go-live. */
const PAUSED = false;
export const TESTERS_ON = !PAUSED;
