// The app screenshot for a media name and language, and its readable crops (tools/make_crops.mjs): one lookup for
// AppShot (the whole picture) and ShotCard (the crop on a home card), so both show the same file.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/media/*/*.png', { eager: true });
const crops = import.meta.glob<{ default: ImageMetadata }>('../assets/crops/*/*.png', { eager: true });

// the names the test laptop used for the same pictures (MSI §46)
const ALIAS: Record<string, string> = {
  '04-source-page': '04-source-open', '05-scam-warning': '05-ai-note', '07-image-question': '06-image',
  '08-recording': '07-recording', '11-compare-models': '11-compare', '12-settings-phone': '12-phone',
};

/** The file of a shot: the page language first, then English. */
export function shotFile(name: string, lang: string): { lang: string; base: string; img: ImageMetadata } | null {
  for (const l of [lang, 'en']) {
    for (const base of [name, ALIAS[name]]) {
      if (!base) continue;
      const f = files[`../assets/media/${l}/${l}-${base}.png`];
      if (f) return { lang: l, base, img: f.default };
    }
  }
  return null;
}

/** The crops of that same file: d (wide card) and m (phone), each stored at twice its size. */
export function shotCrops(name: string, lang: string): { d: ImageMetadata; m: ImageMetadata } | null {
  const f = shotFile(name, lang);
  if (!f) return null;
  const at = (v: string) => crops[`../assets/crops/${f.lang}/${f.lang}-${f.base}-${v}.png`]?.default;
  const d = at('d');
  const m = at('m');
  return d && m ? { d, m } : null;
}
