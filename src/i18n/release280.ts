import type { Lang } from './ui';
import { RELEASE } from '../data/release';
import { rel270 } from './release270';
import { rel281, has281, rel282, has282, rel283, has283, rel284, has284, rel290, has290 } from './release281';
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

/** The news pill of the newest release offered: 2.9.0, 2.8.4, 2.8.3, 2.8.2, 2.8.1 or 2.8.0 once GitHub offers it, before that 2.7.0. */
export function newsPill(lang: Lang): { tag: string; pill: string; anchor: string } | undefined {
  if (quiet) return undefined;
  // after a later 2.9.x release the pill still points at 2.9.0's news, so it names "2.9" without the last number
  if (has290) { const r = rel290[lang] ?? rel290.en!; return { tag: RELEASE.version === '2.9.0' ? r.tag : r.tag.replace('2.9.0', '2.9'), pill: r.pill, anchor: '#v2-9-0' }; }
  if (has284) { const r = rel284[lang] ?? rel284.en!; return { tag: r.tag, pill: r.pill, anchor: '#v2-8-4' }; }
  if (has283) { const r = rel283[lang] ?? rel283.en!; return { tag: r.tag, pill: r.pill, anchor: '#v2-8-3' }; }
  if (has282) { const r = rel282[lang] ?? rel282.en!; return { tag: r.tag, pill: r.pill, anchor: '#v2-8-2' }; }
  if (has281) { const r = rel281[lang] ?? rel281.en!; return { tag: r.tag, pill: r.pill, anchor: '#v2-8-1' }; }
  if (has280) { const r = rel280[lang] ?? rel280.en!; return { tag: r.tag, pill: r.pill, anchor: '#v2-8-0' }; }
  if (has270) { const r = rel270[lang] ?? rel270.en!; return { tag: r.tag, pill: r.pill, anchor: '#v2-7-0' }; }
  return undefined;
}
