// Since which StarkLLM release a new site language is shown. Owner's rule (31 Dec 2026): the language an app update adds
// comes to the site too, and goes live with that update. Ukrainian comes with the app in 2.11: its pages, its place in the
// language switcher, its hreflang tags, its sitemap entries and Lucy's Ukrainian index appear only when the release the site
// offers (src/data/release.json) is this version or newer. To preview it earlier, lower UK_SINCE locally (never commit that).
import { RELEASE } from './release';

export const UK_SINCE = '2.11.0';
const n = (v: string) => v.split('.').map(Number);
const newer = (v: string, since: string) => {
  const [a, b, c] = n(v), [x, y, z] = n(since);
  return a > x || (a === x && (b > y || (b === y && c >= z)));
};
export const hasUk = newer(RELEASE.version, UK_SINCE);
