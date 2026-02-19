/**
 * Generates a 1200x630 Open Graph image from public/dp.png.
 * Fits your portrait in the center with theme background (#0F172A).
 * Run: node scripts/generate-og-image.mjs
 */

import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const srcPath = join(root, 'public', 'dp.png');
const outPng = join(root, 'public', 'og-image.png');
const outJpg = join(root, 'public', 'og-image.jpg');

const WIDTH = 1200;
const HEIGHT = 630;
const BG_HEX = '#0F172A';

async function main() {
  const image = sharp(srcPath);
  const meta = await image.metadata();
  const w = meta.width ?? 1;
  const h = meta.height ?? 1;

  // Scale to fit height 630, so width becomes 630 for a square
  const scale = HEIGHT / Math.max(w, h);
  const fitW = Math.round(w * scale);
  const fitH = Math.round(h * scale);
  const left = Math.round((WIDTH - fitW) / 2);
  const top = Math.round((HEIGHT - fitH) / 2);

  const resized = await image
    .resize(fitW, fitH, { fit: 'fill' })
    .toBuffer();

  const background = Buffer.from(
    `<svg width="${WIDTH}" height="${HEIGHT}">
      <rect width="100%" height="100%" fill="${BG_HEX}"/>
    </svg>`
  );

  const composed = sharp(background).composite([{ input: resized, left, top }]);

  await composed.clone().png().toFile(outPng);
  await composed
    .clone()
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outJpg);

  console.log('Generated public/og-image.png and public/og-image.jpg (1200×630)');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
