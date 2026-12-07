// The themes of StarkLLM 2.8 for the home strip "Choose your look" (ThemeStrip.astro) and the page /themes (ThemesPage.astro):
// the list in the app's order, the default themes, colours for the swatches, the names (themeNames.ts) and the texts
// (langs/<lang>/themes.ts). Pictures: src/assets/themes/<lang>/<id>.webp, the top of the start page of the app in each
// theme, taken at twice the size from the themes build (tools: ~/bidi-shots/theme-shoot.js).
import type { ImageMetadata } from 'astro';
import { byLang, type Lang } from './ui';
import { themeNames } from './themeNames';
import en from './langs/en/themes';

export type ThemeGroup = 'dark' | 'light' | 'contrast' | 'pattern';
export type Theme = { id: string; group: ThemeGroup; bg: string; card: string; accent: string; added28?: boolean };

// the app's list (utils/themes.js): the themes added in 2.8 first, then the older ones; Liquid Glass was removed in 2.8
export const THEMES: Theme[] = [
  { id: 'midnight', group: 'dark', bg: '#0b0e14', card: '#161b26', accent: '#7c4dff', added28: true },
  { id: 'oled', group: 'dark', bg: '#000000', card: '#0f0f10', accent: '#38bdf8', added28: true },
  { id: 'ember', group: 'dark', bg: '#110c09', card: '#211913', accent: '#f97316', added28: true },
  { id: 'fjord', group: 'dark', bg: '#0c141c', card: '#182532', accent: '#22d3ee', added28: true },
  { id: 'forest', group: 'dark', bg: '#0a110e', card: '#15211b', accent: '#34d399', added28: true },
  { id: 'rose', group: 'dark', bg: '#120a10', card: '#22151f', accent: '#f472b6', added28: true },
  { id: 'dark', group: 'dark', bg: '#05070a', card: '#121622', accent: '#8c14fc' },
  { id: 'pink', group: 'dark', bg: '#0a040b', card: '#220f28', accent: '#f43f5e' },
  { id: 'black', group: 'dark', bg: '#000000', card: '#101010', accent: '#0284c7' },
  { id: 'emerald', group: 'dark', bg: '#030c08', card: '#0d281e', accent: '#10b981' },
  { id: 'amber', group: 'dark', bg: '#0b0602', card: '#26190b', accent: '#f59e0b' },
  { id: 'nord', group: 'dark', bg: '#060f18', card: '#152c43', accent: '#0891b2' },
  { id: 'paper', group: 'light', bg: '#f4efe6', card: '#fffdf9', accent: '#245f8c', added28: true },
  { id: 'mist', group: 'light', bg: '#eef2f5', card: '#ffffff', accent: '#0f766e', added28: true },
  { id: 'light', group: 'light', bg: '#f0f2f8', card: '#ffffff', accent: '#8c14fc' },
  { id: 'contrast-dark', group: 'contrast', bg: '#000000', card: '#0a0a0a', accent: '#ffd400', added28: true },
  { id: 'contrast-light', group: 'contrast', bg: '#ffffff', card: '#ffffff', accent: '#0033cc', added28: true },
  { id: 'doodle-night', group: 'pattern', bg: '#0b141a', card: '#1f2c33', accent: '#14b8a6' },
  { id: 'doodle-plus', group: 'pattern', bg: '#f1e9df', card: '#fffdf9', accent: '#0f766e', added28: true },
  { id: 'doodle', group: 'pattern', bg: '#efe6dc', card: '#fffdf9', accent: '#0f766e' },
  { id: 'flowers', group: 'pattern', bg: '#fdf2f6', card: '#ffffff', accent: '#db2777' },
  { id: 'matrix', group: 'pattern', bg: '#000a03', card: '#02140a', accent: '#16a34a' },
  { id: 'stars', group: 'pattern', bg: '#0a0f24', card: '#161e44', accent: '#f59e0b' },
];
// the app's defaults for a new installation (utils/themeIds.js: owner's choice, 7 Dec 2026)
export const DEFAULT_DARK = 'doodle-night';
export const DEFAULT_LIGHT = 'paper';
// the home strip: the two defaults, then a few distinct looks
export const STRIP = ['doodle-night', 'paper', 'midnight', 'oled', 'contrast-dark', 'ember'];

export type ThemesText = typeof en;
export const themesText = byLang(import.meta.glob('./langs/*/themes.ts', { eager: true, import: 'default' }), en, 'themes') as Record<Lang, ThemesText>;
export const themeName = (id: string, lang: Lang) => themeNames[lang]?.[id] ?? themeNames.en[id] ?? id;

const pics = import.meta.glob<{ default: ImageMetadata }>('../assets/themes/*/*.webp', { eager: true });
/** the picture of a theme in the page language, else the English one */
export function themePic(id: string, lang: Lang): { img: ImageMetadata; lang: string } | null {
  for (const l of [lang, 'en']) { const f = pics[`../assets/themes/${l}/${id}.webp`]; if (f) return { img: f.default, lang: l }; }
  return null;
}
/** a number in the page's digits (Persian digits on Persian pages) */
export const themeNum = (n: number, lang: Lang) => (lang === 'fa' ? n.toLocaleString('fa-IR') : String(n));
/** a text with {n} and {path} filled in */
export function themeFill(s: string, lang: Lang): string {
  const t = themesText[lang];
  return s.replace(/\{n\}/g, themeNum(THEMES.length, lang)).replace(/\{path\}/g, t.path);
}

const SEP: Partial<Record<Lang, [string, string]>> = { zh: ['、', '。'], ja: ['、', '。'], fa: ['، ', '. '], ar: ['، ', '. '] };
/** one paragraph: the defaults, then every group with the app's names (tech-themes "what"; Lucy's FAQ matches its start) */
export function themeOverview(lang: Lang): string {
  const t = themesText[lang], [sep, end] = SEP[lang] ?? [', ', '. '];
  const colon = lang === 'zh' || lang === 'ja' ? '：' : lang === 'fr' ? ' : ' : ': ';
  const parts = [`${t.page.defaultDark}${colon}${themeName(DEFAULT_DARK, lang)}`, `${t.page.defaultLight}${colon}${themeName(DEFAULT_LIGHT, lang)}`];
  for (const g of ['dark', 'light', 'contrast', 'pattern'] as ThemeGroup[]) {
    parts.push(`${t.page.groups[g]}${colon}${THEMES.filter((x) => x.group === g).map((x) => themeName(x.id, lang)).join(sep)}`);
  }
  return parts.join(end) + end.trim();
}
