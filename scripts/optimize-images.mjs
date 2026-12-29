// Makes the small WebP copies the site shows on phones. Run with: npm run images
// Works on this computer only, and only reads the original photos.
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { birthdayContent as c } from '../src/data/birthday-content.js';

const WIDTHS = [480, 1080, 1600]; // small screens, the widest iPhone at 3x (440 px x 0.78 x 3 = 1030), the viewer on a large screen
const OUT = '/images/optimized';

const photos = new Set(
  [...c.gallery.map((g) => g.image), ...c.timeline.map((t) => t.image?.src), c.birthday.image?.src, c.finalMessage.image?.src].filter(Boolean),
);

mkdirSync(`public${OUT}`, { recursive: true });

const manifest = {};
const total = { before: 0, after: 0 };
for (const src of photos) {
  const file = `public${src}`;
  const base = `${OUT}/${src.replace('/images/', '').replace(/\.\w+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  if (Object.values(manifest).some((m) => m.base === base)) throw new Error(`Two photos have nearly the same name; please rename one: ${src}`);

  const { width } = (await sharp(file).metadata()).autoOrient;
  const widths = [...new Set([...WIDTHS.filter((w) => w < width * 0.9), Math.min(width, WIDTHS.at(-1))])];
  const files = await Promise.all(widths.map((w) => sharp(file).autoOrient().resize({ width: w }).webp({ quality: 68 }).toFile(`public${base}-${w}.webp`)));
  const sizes = files.map((f) => f.size);

  const { size } = statSync(file);
  manifest[src] = { base, widths, bytes: size };
  total.before += size;
  total.after += sizes.reduce((a, b) => a + b);
  console.log(`${src}  ${Math.round(size / 1024)} KB -> ${widths.map((w, i) => `${w}px ${Math.round(sizes[i] / 1024)} KB`).join(', ')}`);
}

writeFileSync('src/data/image-manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);

// Only now that everything worked: remove copies of photos no longer used.
const current = new Set(Object.values(manifest).flatMap((m) => m.widths.map((w) => `${m.base}-${w}.webp`)));
for (const name of readdirSync(`public${OUT}`)) if (!current.has(`${OUT}/${name}`)) rmSync(`public${OUT}/${name}`);

console.log(`${photos.size} photos: originals ${Math.round(total.before / 1024)} KB, all small copies ${Math.round(total.after / 1024)} KB`);
