// Crops of the app screenshots for the home cards: the part of each shot the card talks about, big enough to read
// (src/data/shot-crops.json). Run before every build and dev start (package.json); writes src/assets/crops/<lang>/
// <lang>-<shot>-<d|m>.png at twice the cropped size, so the page can offer 1x and 2x. Not committed (.gitignore):
// the screenshots stay the only source. A crop newer than its screenshot and the rectangles is kept.
import { readFileSync, readdirSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const media = join(root, 'src/assets/media');
const out = join(root, 'src/assets/crops');
const spec = join(root, 'src/data/shot-crops.json');
const { layouts, files } = JSON.parse(readFileSync(spec, 'utf8'));
const specTime = statSync(spec).mtimeMs;
const RTL = new Set(['fa', 'ar']);

let made = 0, kept = 0;
for (const lang of readdirSync(media)) {
  const dir = join(media, lang);
  if (!statSync(dir).isDirectory()) continue;
  for (const file of readdirSync(dir)) {
    const m = file.match(new RegExp(`^${lang}-(.+)\\.png$`));
    if (!m) continue;
    const shot = m[1];
    const src = join(dir, file);
    const { width, height } = await sharp(src).metadata();
    const layout = RTL.has(lang) ? (width === 1440 ? 'rtl' : 'rtl1280') : (width === 1280 ? 'ltr' : '');
    const rects = files[`${lang}-${shot}`] || (layouts[layout] || {})[shot];
    if (!rects) continue;
    for (const v of ['d', 'm']) {
      const r = rects[v];
      if (!r) continue;
      const [x, y, w, h] = r;
      if (x < 0 || y < 0 || x + w > width || y + h > height) throw new Error(`${file} ${v}: [${r}] is outside ${width}x${height}`);
      const dest = join(out, lang, `${lang}-${shot}-${v}.png`);
      if (existsSync(dest)) {
        const t = statSync(dest).mtimeMs;
        if (t > statSync(src).mtimeMs && t > specTime) { kept++; continue; }
      }
      mkdirSync(dirname(dest), { recursive: true });
      await sharp(src).extract({ left: x, top: y, width: w, height: h })
        .resize({ width: w * 2, height: h * 2, kernel: 'lanczos3' })
        .png({ compressionLevel: 9 }).toFile(dest);
      made++;
    }
  }
}
console.log(`make_crops: ${made} made, ${kept} up to date`);
