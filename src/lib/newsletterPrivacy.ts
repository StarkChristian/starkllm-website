// The newsletter section of the privacy policy (datenschutz.main.html, privacy-policy.main.html, between the
// <!-- newsletter:start --> and <!-- newsletter:end --> comments) is built only when the sign-up is shown, so the
// live privacy pages do not describe a sign-up that does not exist yet.
// Guard: once Zoho is connected, the build fails while the section still carries its draft marker (owner review pending).
import { NEWSLETTER_ON, NEWSLETTER_SHOW, TURNSTILE_SITEKEY } from '../config/newsletter';

// The Turnstile paragraph inside that section is built only when the form really carries the widget.
const TURNSTILE = /[ \t]*<!-- turnstile:start\b[\s\S]*?<!-- turnstile:end -->\r?\n?/g;
const SECTION = /[ \t]*<!-- newsletter:start\b[\s\S]*?<!-- newsletter:end -->\n?/g;

export const withNewsletterSection = (html: string, file: string): string => {
  if (!NEWSLETTER_SHOW) return html.replace(SECTION, '');
  if (!TURNSTILE_SITEKEY) html = html.replace(TURNSTILE, '');
  if (NEWSLETTER_ON && html.includes('<!-- newsletter:draft')) {
    throw new Error(`${file}: the newsletter section is still a draft. The owner must review it; then remove the "newsletter:draft" marker and the draft box.`);
  }
  return html;
};
