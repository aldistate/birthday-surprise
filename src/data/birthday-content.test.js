import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { birthdayContent as c } from './birthday-content';
import manifest from './image-manifest.json';

// Exact, case-sensitive match per path segment: Windows ignores case, Netlify does not.
const existsInPublic = (p) => {
  let dir = path.join(process.cwd(), 'public');
  for (const segment of p.split('/').filter(Boolean)) {
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(segment)) return false;
    dir = path.join(dir, segment);
  }
  return true;
};

// Every place a photo can be configured, so a typo in a path is caught before she sees it.
const allImages = () => [
  ...c.gallery.map((g) => g.image),
  ...c.timeline.filter((t) => t.image).map((t) => t.image.src),
  c.birthday.image?.src,
  c.finalMessage.image?.src,
].filter(Boolean);

describe('birthday content config', () => {
  it('has the fixed copy from the brief', () => {
    expect(c.birthdayDate).toBe('31 May 2027');
    expect(c.opening.title).toBe('For My Dearest Love');
    expect(c.opening.message).toBe('I have something special prepared just for you.');
    expect(c.opening.buttonLabel).toBe('Open Your Surprise');
  });

  it('has no [placeholder] text left for her to find', () => {
    const texts = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(texts) : []);
    expect(texts(c).filter((t) => /\[.*\]/s.test(t))).toEqual([]);
  });

  it('describes every photo, each in its own words', () => {
    const alts = [...c.gallery, ...c.timeline.map((t) => t.image), c.birthday.image, c.finalMessage.image].filter(Boolean).map((i) => i.alt?.trim());
    expect(alts.every(Boolean)).toBe(true);
    expect(new Set(alts).size).toBe(alts.length);
  });

  it('names are filled in', () => {
    expect(c.wifeName.trim()).not.toBe('');
    expect(c.husbandName.trim()).not.toBe('');
  });

  it('every configured image exists in public/', () => {
    const missing = allImages().filter((p) => !p.startsWith('/images/') || !existsInPublic(p));
    expect(missing).toEqual([]);
  });

  it('every photo has up-to-date small copies for phones (failing? run: npm run images)', () => {
    const upToDate = (p) => manifest[p]?.bytes === fs.statSync(path.join('public', p)).size && manifest[p].widths.every((w) => existsInPublic(`${manifest[p].base}-${w}.webp`));
    expect(allImages().filter((p) => !upToDate(p))).toEqual([]);
  });

  it('gallery items are complete and have unique ids', () => {
    expect(c.gallery.length).toBeGreaterThanOrEqual(3);
    for (const g of c.gallery) {
      expect(g).toEqual(expect.objectContaining({ id: expect.any(String), image: expect.any(String), caption: expect.any(String), isPlaceholder: expect.any(Boolean) }));
    }
    expect(new Set(c.gallery.map((g) => g.id)).size).toBe(c.gallery.length);
  });

  it('timeline, love reasons and letter have content', () => {
    expect(c.timeline.length).toBeGreaterThan(0);
    c.timeline.forEach((t) => expect(t.title && t.description).toBeTruthy()); // date is optional
    expect(c.loveReasons.length).toBeGreaterThan(0);
    expect(new Set(c.loveReasons.map((r) => r.id)).size).toBe(c.loveReasons.length);
    expect(c.letter.paragraphs.length).toBeGreaterThan(0);
  });

  it('music file exists when a path is configured', () => {
    if (c.music.src) expect(existsInPublic(c.music.src), c.music.src).toBe(true);
    expect(c.music.volume).toBeGreaterThan(0);
    expect(c.music.volume).toBeLessThanOrEqual(1);
  });
});
