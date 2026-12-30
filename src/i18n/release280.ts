import type { Lang } from './ui';
import { RELEASE } from '../data/release';
import { rel270 } from './release270';
import { rel281, has281, rel282, has282, rel283, has283, rel284, has284, rel290, has290, rel210, has210 } from './release281';
// StarkLLM 2.8.0: news pill, changelog entry and the three privacy levels, one file per language
// (src/i18n/langs/<lang>/release280.ts, generated from the reviewed 2.8 texts). Nothing of it shows before the GitHub
// release offered is 2.8.0 or newer, so an early merge is harmless.
export type Rel280 = { tag: string; pill: string; title: string; notesLang: string; notes: string; levels: string[] };

const all = Object.fromEntries(Object.entries(import.meta.glob('./langs/*/release280.ts', { eager: true, import: 'default' })).map(([p, v]) => [p.split('/').slice(-2)[0], v as Rel280]));
export const rel280: Partial<Record<Lang, Rel280>> = all;

const [maj, min] = RELEASE.version.split('.').map(Number);
export const has280 = maj > 2 || (maj === 2 && min >= 8);
const has270 = maj > 2 || (maj === 2 && min >= 7);

/** 2.8.5 is one repair only: no "New in ..." on the first page and the download page, for this version alone. */
export const quiet = RELEASE.version === '2.8.5';

/** The anchor of a version on the changelog page (2.9.1 -> #v2-9-1). */
export const changelogAnchor = (version: string) => '#v' + version.replace(/\./g, '-');

/** The badge in the hero of the first page and on the download page.
 * tag: always the release the site offers ("v" + RELEASE.version, from src/data/release.json), so it can never fall
 * behind a new release; digits need no translation. pill: the words of the newest release with its own feature pill
 * (2.9.0 now; a small release such as 2.9.1 has none). The link goes to the changelog entry of the offered release.
 * tools/check_release.mjs (hero check) stops the build if a built first page shows another version. */
export function newsPill(lang: Lang): { tag: string; pill: string; anchor: string } | undefined {
  if (quiet) return undefined;
  const r = has210 ? (rel210[lang] ?? rel210.en!) : has290 ? (rel290[lang] ?? rel290.en!) : has284 ? (rel284[lang] ?? rel284.en!) : has283 ? (rel283[lang] ?? rel283.en!)
    : has282 ? (rel282[lang] ?? rel282.en!) : has281 ? (rel281[lang] ?? rel281.en!) : has280 ? (rel280[lang] ?? rel280.en!)
    : has270 ? (rel270[lang] ?? rel270.en!) : undefined;
  if (!r) return undefined;
  return { tag: 'v' + RELEASE.version, pill: r.pill, anchor: changelogAnchor(RELEASE.version) };
}
