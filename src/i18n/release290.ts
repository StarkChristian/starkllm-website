import type { Lang } from './ui';
import { RELEASE } from '../data/release';
import { rel290, has290, type Mac290 } from './release281';
// StarkLLM 2.9.0, the first Mac version. The words are in src/i18n/langs/<lang>/release290.ts (`mac`).
// The Mac download shows only when the GitHub release the build fetched is 2.9.0 or newer AND has the disk image
// (StarkLLM-v<version>-mac-arm64.dmg, src/data/release.json `mac`). Until then every page keeps "Mac: coming soon".

/** Does the release the site offers have a Mac download? */
export const hasMac = has290 && !!RELEASE.mac;
export const macText = (lang: Lang): Mac290 => (rel290[lang]?.mac ?? rel290.en!.mac)!;

const deep = (v: unknown, f: (s: string) => string): unknown =>
  typeof v === 'string' ? f(v)
    : Array.isArray(v) ? v.map((x) => deep(x, f))
      : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x, f)]))
        : v;

/** Page texts by language: once there is a Mac download, the sentence "Mac: coming soon. ..." becomes the Mac requirements
 * and "Windows 10 and 11" in the call to action and the hero line becomes "Windows and Mac" (`swap`). */
export const macNow = <T extends object>(texts: T): T => (hasMac
  ? Object.fromEntries(Object.entries(texts).map(([l, v]) => { const m = macText(l as Lang); return [l, deep(v, (s) => m.swap.reduce((t, [a, b]) => t.replaceAll(a, b), s.replaceAll(m.was, m.now)))]; })) as T
  : texts);

/** Title and description of the home page and description of the features page: "on your Windows PC" names the Mac too
 * once there is a Mac download (`metaSwap`). Without it the texts stay exactly as they are. The build stops if a text
 * no longer has the words to replace, so a later edit cannot drop the Mac unnoticed. */
export const macMeta = <M extends { title: string; description?: string }>(lang: Lang, meta: M, title = true, notOnMac = false): M => {
  const [a, b] = macText(lang).metaSwap;
  const put = (s: string) => {
    if (!s.includes(a)) throw new Error(`[release290] ${lang}: "${a}" is not in "${s}" (metaSwap in src/i18n/langs/${lang}/release290.ts)`);
    return hasMac ? s.replaceAll(a, b) : s;
  };
  // The features page lists web tasks and the terminal, which the Mac does not have yet: say so (`featuresNote`).
  const desc = (s: string) => (hasMac && notOnMac ? put(s) + (/[。！？]$/.test(put(s)) ? '' : ' ') + macText(lang).featuresNote : put(s));   // no space after a CJK full stop
  return { ...meta, ...(title ? { title: put(meta.title) } : {}), ...(meta.description === undefined ? {} : { description: desc(meta.description) }) };
};

/** A text that names only the Windows PC (the footer line, Lucy's first step on the home page) names the Mac too once
 * there is a Mac download. The words to replace are `metaSwap`, or a pair of `saySwap` where the text words it
 * differently. The build stops if a text has none of them, so a later edit cannot drop the Mac unnoticed. */
export const macSay = (lang: Lang, s: string): string => {
  const m = macText(lang);
  const pair = [m.metaSwap, ...(m.saySwap ?? [])].find(([a]) => s.includes(a));
  if (!pair) throw new Error(`[release290] ${lang}: none of the words of metaSwap/saySwap is in "${s}" (src/i18n/langs/${lang}/release290.ts)`);
  return hasMac ? s.replaceAll(pair[0], pair[1]) : s;
};

/** The home page's questions: with the Mac download, "Is there a version for Mac?" (`faqQ`) follows "What does my PC
 * need?" (the third question). The answer is made of the Mac texts the download and help pages show. */
export const macFaq = <T extends { faq: { items: string[][] } }>(texts: Record<string, T>): Record<string, T> => (hasMac
  ? Object.fromEntries(Object.entries(texts).map(([l, v]) => {
    const m = macText(l as Lang);
    const a = [m.now, m.install, m.notYet].reduce((t, s) => t + (/[。！？]$/.test(t) ? '' : ' ') + s);   // no space after a CJK full stop
    const items = [...v.faq.items];
    items.splice(3, 0, [m.faqQ, a]);
    return [l, { ...v, faq: { ...v.faq, items } }];
  })) as Record<string, T>
  : texts);
