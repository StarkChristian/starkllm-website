// Helpers of the modern home concepts: marked letter lines, numbers per language and app screenshots as webp.
import { getImage } from 'astro:assets';
import { shotFile } from './shots';
import { media } from '../i18n/site';
import { languages, type Lang } from '../i18n/ui';

export const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
/** [[...]] in a letter line becomes <mark> */
export const marked = (s: string) => esc(s).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');
export const plain = (s: string) => s.replace(/\[\[|\]\]/g, '');
export const numOf = (lang: Lang) => (n: number) => n.toLocaleString(languages[lang].locale.replace('_', '-'), { useGrouping: false });

export type Shot = { src: string; srcset: string; w: number; h: number; alt: string };
/** An app screenshot of the page language (English when missing) as webp, 1x and 2x. */
export async function shot(name: string, lang: Lang, width = 720): Promise<Shot | null> {
  const f = shotFile(name, lang);
  if (!f) return null;
  const w = Math.min(width, f.img.width);
  const w2 = Math.min(width * 2, f.img.width);
  const one = await getImage({ src: f.img, format: 'webp', width: w, quality: 78 });
  const two = await getImage({ src: f.img, format: 'webp', width: w2, quality: 70 });
  const alt = (media[lang].shots as Record<string, string>)[name] ?? (media.en.shots as Record<string, string>)[name] ?? '';
  return { src: one.src, srcset: `${one.src} ${w}w, ${two.src} ${w2}w`, w, h: Math.round((f.img.height * w) / f.img.width), alt };
}
