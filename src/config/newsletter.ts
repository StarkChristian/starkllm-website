// Newsletter sign-up ("Get notified about new versions"): the ONE place for the Zoho Campaigns connection.
// While `action` or `listKey` is empty the sign-up block is not rendered at all (NEWSLETTER_ON is false), so merging this
// code changes nothing on the live site. To switch it on, fill in the values from Zoho Campaigns:
//   Zoho Campaigns -> Contacts -> Sign-up Forms -> the form for the list "StarkLLM updates" -> Embed -> HTML code.
//   action:  the `action` of its <form> (for the EU data centre usually https://maillist-manage.eu/weboptin.zc)
//   listKey: the value of the hidden list-key input (its name goes into `listKeyField`)
//   hidden:  every other <input type="hidden" name=... value=...> of that embed code (zx, zcvers, mode, zc_formIx, ...)
// Values from the form of the list "StarkLLM updates" (public form ids from https://zcmp.eu/UPUb, not secrets; Zoho's
// optional LASTNAME field is left out).
// The site sends the address straight to Zoho (plain form POST, or fetch with the form POST as fallback). It stores nothing,
// loads no Zoho script and no tracking pixel. Zoho sends the double opt-in confirmation mail.
//
// Local preview only: PUBLIC_NEWSLETTER_FORCE=1 npm run build shows the block with empty values (the form then sends nothing).
// Never set that variable in the release or deploy workflow.

export const NEWSLETTER = {
  /** Form action URL of the Zoho Campaigns sign-up form (https only). */
  action: 'https://zcv2-zcmp.maillist-manage.eu/weboptin.zc',
  /** List key of the list "StarkLLM updates". */
  listKey: '1431c696918f8a33',
  /** Name of the hidden input that carries the list key in Zoho's embed code. Check it against the embed code. */
  listKeyField: 'zcld',
  /** Name of the email input in Zoho's embed code. */
  emailField: 'CONTACT_EMAIL',
  /** Optional: name of a custom Zoho contact field (e.g. "Language", a hidden field in the form) that gets the page language
   *  (en, de, fa, ...), so the release mail can go out per language. Empty: no language is sent. */
  languageField: '',
  /** The other hidden inputs of Zoho's embed code, copied as they are: { name: value }. */
  hidden: {
    submitType: 'optinCustomView',
    emailReportId: '',
    formType: 'QuickForm',
    zx: '14aeac467a',
    zcvers: '2.0',
    oldListIds: '',
    mode: 'OptinCreateView',
    zctd: '',
    zc_trackCode: 'ZCFORMVIEW',
    zc_formIx: '3za424bae95920e404b95ec1576760a9bce7137b7627d3d086cece5f424c106949',
  } as Record<string, string>,
};

const allowedHosts = /(^|\.)(maillist-manage\.(eu|com|in|com\.au|jp|com\.cn|ca|sa)|zohocampaigns\.(eu|com)|campaigns\.zoho\.(eu|com|in|com\.au|jp))$/;
if (NEWSLETTER.action) {
  const u = new URL(NEWSLETTER.action);
  if (u.protocol !== 'https:' || !allowedHosts.test(u.hostname)) {
    throw new Error(`src/config/newsletter.ts: action must be an https address of Zoho Campaigns, got ${NEWSLETTER.action}`);
  }
}

/** True once Zoho Campaigns is connected: the block is built into the pages. */
// Switched off by the owner on 8 Dec 2026 (site sign-ups got no Zoho confirmation mail; no redirect to another site wanted).
// To switch it on again, set PAUSED to false; the Zoho values above stay as they are.
const PAUSED = true;
export const NEWSLETTER_ON = !PAUSED && Boolean(NEWSLETTER.action && NEWSLETTER.listKey);
/** Local screenshot flag (PUBLIC_NEWSLETTER_FORCE=1): shows the block although Zoho is not connected yet. */
export const NEWSLETTER_FORCED = !NEWSLETTER_ON && import.meta.env.PUBLIC_NEWSLETTER_FORCE === '1';
export const NEWSLETTER_SHOW = NEWSLETTER_ON || NEWSLETTER_FORCED;
