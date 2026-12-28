// The changelog parser (src/data/releaseNotes.ts) gives the same result for LF and CRLF release notes, so a Windows
// checkout builds the same changelog. Run: node --test tests/ (Node 22.18+ runs the .ts module directly).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseReleaseNotes, md } from '../src/data/releaseNotes.ts';

const raw = readFileSync(new URL('../src/data/RELEASE_NOTES.md', import.meta.url), 'utf8').replace(/\r\n?/g, '\n');

test('the real release notes parse into versions', () => {
  const { releases } = parseReleaseNotes(raw);
  assert.ok(releases.length > 20);
  for (const r of releases) {
    assert.match(r.version, /^\d+\.\d+\.\d+$/);
    assert.equal(r.id, 'v' + r.version.replaceAll('.', '-'));
    assert.ok(r.title && !/\r/.test(r.title), `title of ${r.version}`);
    assert.ok(r.html.includes('<'), `notes of ${r.version}`);
  }
});

test('CRLF release notes give the same changelog as LF', () => {
  const a = parseReleaseNotes(raw);
  const b = parseReleaseNotes(raw.replace(/\n/g, '\r\n'));
  assert.deepEqual(b, a);
  assert.ok(!JSON.stringify(b).includes('\\r'));
});

test('md() handles CRLF lists and headings', () => {
  assert.equal(md('### Title\r\n\r\n- **one**\r\n- two\r\n'), md('### Title\n\n- **one**\n- two\n'));
  assert.match(md('### Title\r\n- a\r\n'), /<h3>Title<\/h3>\n<ul><li>a\s*<\/li><\/ul>/);
});

test('the release notes are LF in git (.gitattributes)', () => {
  const ga = readFileSync(new URL('../.gitattributes', import.meta.url), 'utf8');
  assert.match(ga, /^src\/data\/RELEASE_NOTES\.md\s+text\s+eol=lf\s*$/m);
});
