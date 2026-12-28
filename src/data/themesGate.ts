// Since which StarkLLM version the themes of the page /themes exist (the 2.8 theme set: feat/themes-281 in the app). The
// home strip, the page and its links appear only when the release the site offers is this version or newer, like the
// other 2.8 texts (src/i18n/release280.ts). One place to change if the themes ship in another version.
import { RELEASE } from './release';

export const THEMES_SINCE = '2.8.0';
const n = (v: string) => v.split('.').map(Number);
const [a, b, c] = n(RELEASE.version), [x, y, z] = n(THEMES_SINCE);
export const hasThemes = a > x || (a === x && (b > y || (b === y && c >= z)));
/** "New in 2.8" (themes `since`) is shown only while the offered release is 2.8.x; from 2.9 on the themes are no longer new. */
export const themesNew = hasThemes && a === x && b === y;
