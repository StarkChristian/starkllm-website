import type { Lang } from './ui';
// The news pill for StarkLLM 2.7.0 on the download page, one file per language: src/i18n/langs/<lang>/release270.ts.
// Source of truth: the release notes of v2.7.0 (GitHub release of the app). The full text of what is new is the manual
// section #new-270 (src/content-html/manual.main*.html) and the changelog (src/data/RELEASE_NOTES.md).
export type Rel270 = { tag: string; pill: string };

const all = Object.fromEntries(Object.entries(import.meta.glob('./langs/*/release270.ts', { eager: true, import: 'default' })).map(([p, v]) => [p.split('/').slice(-2)[0], v as Rel270]));
export const rel270: Partial<Record<Lang, Rel270>> = all;
