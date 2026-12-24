// The guard before a real build: src/data/release.json must describe a public GitHub release exactly.
// Runs in `npm run build` after tools/fetch_release.mjs. It stops the build when
//   - the SHA-256 is not 64 hex characters, or is all zeros, or the file is marked "placeholder" (hand-written),
//   - the release v<version> is not public (missing, draft or pre-release),
//   - the installer's name, size or SHA-256 differ from that release's asset (the same for the Mac disk image and the
//     Android app file, if listed),
//   - SITE_VERSION is set (e.g. SITE_VERSION=2.8.0 for the 2.8 go-live) and the version is another one.
// A private preview with a hand-written release.json is built with `npx astro build` alone and never deployed.
import { readFileSync } from 'node:fs';

const REPO = 'StarkChristian/StarkLLM';
const FILE = new URL('../src/data/release.json', import.meta.url);

function fail(msg) {
  console.error(`\n[release-check] BUILD STOPPED: ${msg}`);
  console.error('[release-check] Build the live site only after the release is public on GitHub (README, "Deploy").\n');
  process.exit(1);
}

let rel;
try {
  rel = JSON.parse(readFileSync(FILE, 'utf8'));
} catch (e) {
  fail(`src/data/release.json cannot be read (${e?.message ?? e}).`);
}
const setup = rel.setup ?? {};
const sha = String(setup.sha256 ?? '');
if (!/^[0-9a-f]{64}$/.test(sha)) fail(`the SHA-256 "${sha}" is not 64 hex characters.`);
if (/^0+$/.test(sha)) fail('the SHA-256 is all zeros: release.json holds placeholders.');
if (rel.placeholder === true || /placeholder/i.test(String(rel.note ?? ''))) fail('release.json is marked as a placeholder (hand-written for a preview).');
if (!/^\d+\.\d+\.\d+$/.test(String(rel.version ?? ''))) fail(`"${rel.version}" is not a version like 2.8.0.`);
const want = process.env.SITE_VERSION;
if (want && want !== rel.version) fail(`SITE_VERSION is ${want}, but the release is ${rel.version}.`);

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'starkllm-website-build' };
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (token) headers.Authorization = `Bearer ${token}`;
let j;
try {
  const r = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/v${rel.version}`, { headers, signal: AbortSignal.timeout(20000) });
  if (r.status === 404) fail(`v${rel.version} is not a public release on GitHub (yet).`);
  if (!r.ok) fail(`GitHub answered ${r.status} ${r.statusText}.`);
  j = await r.json();
} catch (e) {
  fail(`GitHub could not be reached (${e?.message ?? e}).`);
}
if (j.draft || j.prerelease) fail(`v${rel.version} is a draft or pre-release.`);
const a = (j.assets ?? []).find((x) => x.name === setup.name);
if (!a) fail(`the release v${rel.version} has no asset ${setup.name}.`);
if (a.size !== setup.size) fail(`size ${setup.size} differs from the asset (${a.size} bytes).`);
const real = a.digest?.startsWith('sha256:') ? a.digest.slice(7) : '';
if (real !== sha) fail(`SHA-256 ${sha.slice(0, 12)}… differs from the asset (${real.slice(0, 12) || 'none'}…).`);
if (String(j.published_at ?? '').slice(0, 10) !== rel.published) fail(`date ${rel.published} differs from the release (${j.published_at}).`);
for (const [label, f] of [['Android', rel.android]]) {
  if (!f) continue;
  const m = (j.assets ?? []).find((x) => x.name === f.name);
  if (!m) fail(`the release v${rel.version} has no asset ${f.name}.`);
  if (m.size !== f.size) fail(`${label}: size ${f.size} differs from the asset (${m.size} bytes).`);
  const fSha = m.digest?.startsWith('sha256:') ? m.digest.slice(7) : '';
  if (!/^[0-9a-f]{64}$/.test(String(f.sha256 ?? '')) || fSha !== f.sha256) fail(`${label}: SHA-256 differs from the asset ${f.name}.`);
  console.log(`[release-check] OK: ${label} ${f.name}, ${f.size} bytes, sha256 ${fSha.slice(0, 12)}…`);
}
if (rel.mac) {
  const m = (j.assets ?? []).find((x) => x.name === rel.mac.name);
  if (!m) fail(`the release v${rel.version} has no asset ${rel.mac.name}.`);
  if (m.size !== rel.mac.size) fail(`Mac: size ${rel.mac.size} differs from the asset (${m.size} bytes).`);
  const macSha = m.digest?.startsWith('sha256:') ? m.digest.slice(7) : '';
  if (!/^[0-9a-f]{64}$/.test(String(rel.mac.sha256 ?? '')) || macSha !== rel.mac.sha256) fail(`Mac: SHA-256 differs from the asset ${rel.mac.name}.`);
  console.log(`[release-check] OK: Mac ${rel.mac.name}, ${rel.mac.size} bytes, sha256 ${macSha.slice(0, 12)}…`);
}
console.log(`[release-check] OK: v${rel.version} of ${rel.published}, ${setup.name}, ${setup.size} bytes, sha256 ${sha.slice(0, 12)}…`);
