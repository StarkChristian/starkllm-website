// The current release, as written by tools/fetch_release.mjs right before the build (npm run build / npm run dev).
// That script reads the latest GitHub release and stops the build if it cannot; there is no stored fallback, so the
// site never shows an old version, size or date. The page itself makes no network request.
// Every page takes version, date, size, URL and SHA-256 from here; none of them is typed into a text.
import data from './release.json';

export const REPO = 'StarkChristian/StarkLLM';
export const REPO_URL = `https://github.com/${REPO}`;

type Asset = { name: string; url: string; size: number; sha256: string };
// portable is null from 2.0.13 on: the Portable exe is no longer built (roadmap 2026-11-09).
// mac: the disk image for Apple silicon (StarkLLM-v<version>-mac-arm64.dmg), from 2.9.0 on; missing or null = no Mac download shown.
// android: the signed app file (StarkLLM-v<version>-android.apk); missing or null = the phone page shows no APK download.
export type Release = { version: string; published: string; setup: Asset; portable: Asset | null; mac?: Asset | null; android?: Asset | null };

const r = data as Release;
if (!r?.version || !r.published || !r.setup?.url || !r.setup.size || !r.setup.sha256) {
  throw new Error('[release] src/data/release.json is incomplete. Run "node tools/fetch_release.mjs" (npm run build does it).');
}
export const RELEASE: Release = r;
export const V = RELEASE.version;
export const SIZE_MB = Math.round(RELEASE.setup.size / 1_000_000); // decimal megabytes (10^6 bytes)
// A hand-written release.json for a private preview (SHA-256 all zeros, or "placeholder": true): the pages then show
// PENDING_TEXT in place of size and checksum, never invented numbers. tools/check_release.mjs stops every real build
// (npm run build) on such a file, so it never reaches the live site.
export const PENDING = /^0+$/.test(RELEASE.setup.sha256) || (data as { placeholder?: boolean }).placeholder === true;
export const PENDING_TEXT: Record<string, string> = {
  en: 'filled in at release', de: 'wird bei der Veröffentlichung eingetragen', es: 'se indicará al publicar la versión',
  fr: 'sera indiqué à la publication', it: 'sarà indicato al rilascio', tr: 'sürüm yayımlanınca eklenecek',
  zh: '发布时填写', ja: 'リリース時に記入されます', fa: 'هنگام انتشار درج می‌شود', ar: 'يُضاف عند الإصدار', pt: 'será indicado na publicação',
};
// second lock, for a bare `astro build` that skips tools/check_release.mjs: placeholders only with SITE_PREVIEW=1
if (PENDING && process.env.SITE_PREVIEW !== '1') {
  throw new Error('[release] src/data/release.json holds placeholders. A private preview builds with SITE_PREVIEW=1; the live site only with real release data (npm run build).');
}
