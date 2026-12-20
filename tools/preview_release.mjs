// Preview branch only, never merged: the release data of the version that is about to be published.
import { writeFileSync } from 'node:fs';
const v = '2.8.4', name = `StarkLLM-v${v}-Setup.exe`;
writeFileSync(new URL('../src/data/release.json', import.meta.url), JSON.stringify({ version: v, published: '2026-12-20',
  setup: { name, url: `https://github.com/StarkChristian/StarkLLM/releases/download/v${v}/${name}`, size: 614908248, sha256: '1b04dbe5773600997bfef4f9f23cfc6e7d00c846aeb9b0ab7bbf108fd4a68f9d' },
  portable: null, fetched: new Date().toISOString() }, null, 2));
