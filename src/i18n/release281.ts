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
export type Point = { k: string; v: string };
export type Notes = { title: string; notes: string };
export type Rel281 = Partial<Notes> & {
  tag: string; pill: string;
  manual: { nav: string; h2: string; intro: string };
  help?: string;
  features: Partial<Record<string, Point[]>>;
};

const byFolder = <T>(m: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(m).map(([p, v]) => [p.split('/').slice(-2)[0], v as T])) as Partial<Record<Lang, T>>;
export const rel281 = byFolder<Rel281>(import.meta.glob('./langs/*/release281.ts', { eager: true, import: 'default' }));
export const rel282 = byFolder<Rel281>(import.meta.glob('./langs/*/release282.ts', { eager: true, import: 'default' }));
export const rel283 = byFolder<Rel281>(import.meta.glob('./langs/*/release283.ts', { eager: true, import: 'default' }));
export const rel284 = byFolder<Rel281>(import.meta.glob('./langs/*/release284.ts', { eager: true, import: 'default' }));
const rel285 = byFolder<Notes>(import.meta.glob('./langs/*/release285.ts', { eager: true, import: 'default' }));  // one repair: only a changelog entry
const rel272 = byFolder<Notes>(import.meta.glob('./langs/*/release272.ts', { eager: true, import: 'default' }));
const rel271 = byFolder<Notes>(import.meta.glob('./langs/*/release271.ts', { eager: true, import: 'default' }));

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
/** Is this version of the release notes out yet (not newer than the release the site offers)? */
export const released = (version: string) => atLeast(RELEASE.version, version);

/** The translated changelog entry of a version (2.7.1, 2.7.2, 2.8.1, 2.8.2, 2.8.3, 2.8.4, 2.8.5), if there is one for this language. */
export function translatedNotes(lang: Lang, version: string): Notes | undefined {
  const r = ({ '2.7.1': rel271, '2.7.2': rel272, '2.8.1': rel281, '2.8.2': rel282, '2.8.3': rel283, '2.8.4': rel284, '2.8.5': rel285 } as Record<string, Partial<Record<Lang, Partial<Notes>>>>)[version]?.[lang];
  return r?.title && r.notes ? { title: r.title, notes: r.notes } : undefined;
}
