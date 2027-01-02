// The light on the gold mark of the homepage hero: same timing as the app (9 to 14 s), never while the page is hidden
// or with reduced motion, and the CSS keeps the mark still with reduced motion.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { nextShine, mayShine } from '../src/scripts/modern-c.ts';

const win = (reduce) => ({ matchMedia: (q) => ({ matches: reduce && q.includes('reduce') }) });

test('the light comes every 9 to 14 seconds', () => {
  assert.equal(nextShine(() => 0), 9000);
  assert.equal(nextShine(() => 1), 14000);
  assert.equal(nextShine(() => 0.5), 11500);
});

test('no light while the page is hidden or with reduced motion', () => {
  assert.equal(mayShine({ hidden: false }, win(false)), true);
  assert.equal(mayShine({ hidden: true }, win(false)), false);
  assert.equal(mayShine({ hidden: false }, win(true)), false);
  assert.equal(mayShine({ hidden: false }, {}), true);
});

test('reduced motion and print hide the light in the CSS; the hero uses the gold mark', () => {
  const css = fs.readFileSync(new URL('../src/styles/modern-c.css', import.meta.url), 'utf8');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{ \.c-glint, \.c-star \{ display: none !important; \} \}/);
  assert.match(css, /@media print \{ \.c-glint, \.c-star \{ display: none !important; \} \}/);
  const hero = fs.readFileSync(new URL('../src/components/modern/KnotHero.astro', import.meta.url), 'utf8');
  assert.match(hero, /src="\/assets\/logo-gold\.svg\?v=1" width="600" height="600"/);
  assert.doesNotMatch(hero, /<canvas/);
  const svg = fs.readFileSync(new URL('../public/assets/logo-gold.svg', import.meta.url), 'utf8');
  assert.match(svg, /^<svg [^>]*viewBox="-156\.32 -178\.82 312\.64 312\.64"/);
});
