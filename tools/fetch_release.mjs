// Writes src/data/release.json from the latest GitHub release of StarkChristian/StarkLLM: version, date, installer
// name, URL, size and SHA-256. Runs before every build and dev start (package.json), so the site never shows an old
// version, size or date. The page itself makes no network request: everything is in the built HTML.
//
// If GitHub cannot be reached or the release is incomplete, this script stops the build with a clear message.
// There is no silent fallback to older numbers. src/data/release.json is not in git (.gitignore).
//
// A token avoids GitHub's limit of 60 requests per hour: GITHUB_TOKEN or GH_TOKEN, if set, is sent; nothing else is.
import { writeFileSync, mkdirSync } from 'node:fs';

const REPO = 'StarkChristian/StarkLLM';
const API = `https://api.github.com/repos/${REPO}/releases/latest`;
const OUT = new URL('../src/data/release.json', import.meta.url);

function fail(msg) {
  console.error(`\n[release] BUILD STOPPED: ${msg}`);
  console.error('[release] The site shows the version, size, date and SHA-256 of the latest release and must not guess them.');
  console.error('[release] Check the network and https://github.com/' + REPO + '/releases/latest, then build again.\n');
  process.exit(1);
}

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'starkllm-website-build' };
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (token) headers.Authorization = `Bearer ${token}`;

let j;
try {
  const r = await fetch(API, { headers, signal: AbortSignal.timeout(20000) });
  if (!r.ok) fail(`GitHub answered ${r.status} ${r.statusText} for ${API}`);
  j = await r.json();
} catch (e) {
  fail(`GitHub could not be reached (${e?.message ?? e}).`);
}

if (j.draft || j.prerelease) fail(`the latest release ${j.tag_name} is a draft or pre-release.`);
const version = String(j.tag_name ?? '').replace(/^v/, '');
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`the tag "${j.tag_name}" is not a version like v2.7.2.`);
const published = String(j.published_at ?? '').slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(published)) fail(`the release ${j.tag_name} has no publish date.`);

// The Portable exe is no longer built since 2.0.13, so it is optional (null).
const pick = (suffix, optional = false) => {
  const a = (j.assets ?? []).find((x) => x.name.endsWith(suffix));
  if (!a) {
    if (optional) return null;
    fail(`the release ${j.tag_name} has no asset *${suffix}.`);
  }
  const sha = a.digest?.startsWith('sha256:') ? a.digest.slice(7) : '';
  if (!/^[0-9a-f]{64}$/.test(sha)) fail(`GitHub gives no SHA-256 for ${a.name}.`);
  if (!(a.size > 1_000_000)) fail(`${a.name} has an implausible size (${a.size} bytes).`);
  return { name: a.name, url: a.browser_download_url, size: a.size, sha256: sha };
};

// The Mac disk image (Apple silicon) exists from 2.9.0 on; a release without it shows no Mac download.
// The Android app file (StarkLLM-v<version>-android.apk, signed) is optional too; without it the phone page shows no APK.
const out = { version, published, setup: pick('-Setup.exe'), portable: pick('-Portable.exe', true), mac: pick('-mac-arm64.dmg', true), android: pick('-android.apk', true), fetched: new Date().toISOString() };
mkdirSync(new URL('.', OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
console.log(`[release] v${out.version} of ${out.published}, ${out.setup.name}, ${out.setup.size} bytes, sha256 ${out.setup.sha256.slice(0, 12)}...`);
console.log(out.android ? `[release] Android: ${out.android.name}, ${out.android.size} bytes, sha256 ${out.android.sha256.slice(0, 12)}...` : '[release] Android: no *-android.apk in this release, the phone page offers the tester sign-up only.');
console.log(out.mac ? `[release] Mac: ${out.mac.name}, ${out.mac.size} bytes, sha256 ${out.mac.sha256.slice(0, 12)}...` : '[release] Mac: no *-mac-arm64.dmg in this release, the site offers no Mac download.');
