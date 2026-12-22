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
