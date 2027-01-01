import type { Lang } from './ui';
import { RELEASE } from '../data/release';
// StarkLLM 2.8.1 on the site, and the translated changelog entries from 2.7.1 on.
// - src/i18n/langs/<lang>/release281.ts: news pill, changelog entry, manual section "New in 2.8.1", a note on the help
//   page and extra points for the features page (English: no notes, they come from src/data/RELEASE_NOTES.md).
// - src/i18n/langs/<lang>/release271.ts, release272.ts: the changelog entries of 2.7.1 and 2.7.2 (2.8.0: release280.ts).
// What shows is decided by the GitHub release the build fetches (src/data/release.json, tools/fetch_release.mjs):
// nothing of 2.8.1 appears before the latest release is 2.8.1 or newer. To show it earlier (for a preview), change
// SINCE_281; to hide it again, raise it.
// 2.8.2 to 2.8.4 work the same way: src/i18n/langs/<lang>/release282.ts to release284.ts, SINCE_282 to SINCE_284 (no help note).
// 2.9.1 (release291.ts) and 2.9.2 (release292.ts) are small changes, like 2.8.5: only a changelog entry, no SINCE_ switch (released('2.9.1') in the changelog).
// 2.9.0 too (release290.ts, SINCE_290); its files also hold the words of the first Mac version (`mac`, see src/i18n/release290.ts).
export type Point = { k: string; v: string };
export type Notes = { title: string; notes: string };
/** The first Mac version (2.9.0): the words of the Mac download on the download page and of the lines that said "Mac: coming soon". */
export type Mac290 = {
  was: string;        // the sentence the pages had until 2.9.0 ("Mac: coming soon. ..."), exactly as written there
  now: string;        // what replaces it once the release has the Mac disk image
  lede: string;       // second line of the download page's hero (Windows and Mac)
  button: string;     // download button, {v} = version
  h: string;          // heading of the Mac block
  os: string;         // value of the "Operating system" row, {v} = macOS version
  chip: [string, string];
  ollama: [string, string];
  install: string;
  notYet: string;
  size: string;       // label of the size row
  file: string;       // what the file is, after its name in the checksum list
  verify: string;     // above the Terminal command that prints the checksum
  terminal: string;   // the manual's line under "Install from the terminal"
  desc: string;       // description of the download page (Windows and Mac), {v} = version
  winButton: string;  // the Windows download button while there is a Mac button next to it, {v} = version
  termText: string;   // "Install from the terminal", macOS column: what the one line does
  swap: [string, string][];   // "Windows 10 and 11" in the call to action and the hero line -> "Windows and Mac"
  metaSwap: [string, string]; // "Windows PC" in the home page's title and description and the features page's description -> Windows PC or Mac
  featuresNote: string;       // added to the features page's description with the Mac download: what it lists that is not on the Mac yet
  faqQ: string;               // home page question "Is there a version for Mac?" (answer: now + install + notYet, macFaq)
  saySwap?: [string, string][]; // more "Windows PC" -> "Windows PC or Mac" pairs for texts that word it unlike metaSwap (macSay)
  heroMac: string;            // the home page's main button for a Mac visitor (links to the .dmg)
  heroAny: string;            // the same button for any other system, or without JavaScript (links to #download)
  metaMac: string;            // the line under that button for a Mac visitor: replaces "Windows and Mac" (swap[1])
};
/** A help problem of the help page (same shape as src/i18n/help.ts). */
export type HelpProblem = { q: string; cause: string; fix: string[]; code?: string };
export type Rel281 = Partial<Notes> & {
  mac?: Mac290;
  tag: string; pill: string;
  manual: { nav: string; h2: string; intro: string; list?: string };   // list: the manual's points while there are no notes yet (2.10)
  problems?: { h: string; items: HelpProblem[] };                        // 2.10: a group of new problems on the help page
  help?: string;
  features: Partial<Record<string, Point[]>>;
  /** 2.10: cards for the phone page and a line under its pairing steps. */
  phone?: { h2: string; items: { icon: string; title: string; text: string }[]; pairNote: string };
};

const byFolder = <T>(m: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(m).map(([p, v]) => [p.split('/').slice(-2)[0], v as T])) as Partial<Record<Lang, T>>;
export const rel281 = byFolder<Rel281>(import.meta.glob('./langs/*/release281.ts', { eager: true, import: 'default' }));
export const rel282 = byFolder<Rel281>(import.meta.glob('./langs/*/release282.ts', { eager: true, import: 'default' }));
export const rel283 = byFolder<Rel281>(import.meta.glob('./langs/*/release283.ts', { eager: true, import: 'default' }));
export const rel284 = byFolder<Rel281>(import.meta.glob('./langs/*/release284.ts', { eager: true, import: 'default' }));
export const rel290 = byFolder<Rel281>(import.meta.glob('./langs/*/release290.ts', { eager: true, import: 'default' }));
// 2.10 (release210.ts, SINCE_210): news pill, manual section, help note and problems, feature points, and the changelog
// entry (title, notes; English in src/data/RELEASE_NOTES.md).
export const rel210 = byFolder<Rel281>(import.meta.glob('./langs/*/release210.ts', { eager: true, import: 'default' }));
const rel291 = byFolder<Notes>(import.meta.glob('./langs/*/release291.ts', { eager: true, import: 'default' }));  // one change: only a changelog entry
const rel292 = byFolder<Notes>(import.meta.glob('./langs/*/release292.ts', { eager: true, import: 'default' }));  // small changes: only a changelog entry
const rel285 = byFolder<Notes>(import.meta.glob('./langs/*/release285.ts', { eager: true, import: 'default' }));  // one repair: only a changelog entry
const rel272 = byFolder<Notes>(import.meta.glob('./langs/*/release272.ts', { eager: true, import: 'default' }));
const rel271 = byFolder<Notes>(import.meta.glob('./langs/*/release271.ts', { eager: true, import: 'default' }));
// 2.0.0 to 2.7.0: short entries in simple words per language (src/i18n/langs/<lang>/changelogOld.ts, by version).
// English has none: it shows the full release notes. These versions are all published, so no SINCE_ switch.
const relOld = byFolder<Record<string, Notes>>(import.meta.glob('./langs/*/changelogOld.ts', { eager: true, import: 'default' }));

/** true if version a is b or newer (versions like 2.8.1) */
export function atLeast(a: string, b: string): boolean {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0);
  return true;
}
/** The version from which the 2.8.1 texts show. */
export const SINCE_281 = '2.8.1';
export const has281 = atLeast(RELEASE.version, SINCE_281);
export const SINCE_282 = '2.8.2';
export const has282 = atLeast(RELEASE.version, SINCE_282);
export const SINCE_283 = '2.8.3';
export const has283 = atLeast(RELEASE.version, SINCE_283);
export const SINCE_284 = '2.8.4';
export const has284 = atLeast(RELEASE.version, SINCE_284);
export const SINCE_290 = '2.9.0';
export const has290 = atLeast(RELEASE.version, SINCE_290);
export const SINCE_210 = '2.10.0';
export const has210 = atLeast(RELEASE.version, SINCE_210);
/** Is this version of the release notes out yet (not newer than the release the site offers)? */
export const released = (version: string) => atLeast(RELEASE.version, version);

/** The translated changelog entry of a version (2.0.0 to 2.7.0 short, 2.7.1, 2.7.2, 2.8.1 to 2.8.5, 2.9.0, 2.9.1, 2.9.2, 2.10.0), if there is one for this language.
 * 2.9.0 has one in English too: the site shows a shorter text than the app's release notes. */
export function translatedNotes(lang: Lang, version: string): Notes | undefined {
  const r = ({ '2.7.1': rel271, '2.7.2': rel272, '2.8.1': rel281, '2.8.2': rel282, '2.8.3': rel283, '2.8.4': rel284, '2.8.5': rel285, '2.9.0': rel290, '2.9.1': rel291, '2.9.2': rel292, '2.10.0': rel210 } as Record<string, Partial<Record<Lang, Partial<Notes>>>>)[version]?.[lang];
  if (r?.title && r.notes) return { title: r.title, notes: r.notes };
  const o = relOld[lang]?.[version];
  return o?.title && o.notes ? { title: o.title, notes: o.notes } : undefined;
}
