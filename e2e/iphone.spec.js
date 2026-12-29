import { test, expect } from '@playwright/test';
import { birthdayContent as content } from '../src/data/birthday-content.js';

// What she sees on an iPhone. Heights are what Safari leaves for the page while its bars are showing.
const PHONES = [
  { width: 390, height: 664 },
  { width: 375, height: 553 },
  { width: 320, height: 454 },
];
const WIDTHS = [320, 360, 375, 390, 393, 402, 430, 440];
const KEY = 'alwmfy:progress:v1';
const heading = (page) => page.getByRole('heading', { level: 1 });

async function openChapter(page, number) {
  await page.goto('/');
  await page.evaluate(([k, c]) => localStorage.setItem(k, JSON.stringify({ chapter: c })), [KEY, number - 1]);
  await page.reload();
  await expect(heading(page)).toBeVisible();
}

for (const viewport of PHONES) {
  test.describe(`iPhone screen ${viewport.width}×${viewport.height}`, () => {
    test.use({ viewport });

    test('the envelope and its button fit on the first screen', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByRole('button', { name: 'Open Your Surprise' })).toBeInViewport({ ratio: 1 });
    });

    test('after the candle, she reads the card from its top', async ({ page }) => {
      await openChapter(page, 2);
      await page.getByRole('button', { name: content.birthday.wishButton }).click();
      await page.getByRole('button', { name: 'Blow out the candle' }).click();
      const card = page.getByRole('article');
      await expect(card).toBeFocused();
      await page.waitForTimeout(1200); // smooth scroll
      const { y } = await card.boundingBox();
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThan(120);
      await expect(page.getByText(content.birthday.message[0])).toBeInViewport();
    });

    test('the photo viewer shows every photo and caption whole', async ({ page }) => {
      await openChapter(page, 3);
      await page.getByRole('button', { name: /^View photo/ }).first().click();
      const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
      for (const [i, item] of content.gallery.entries()) {
        await expect(viewer.getByText(`${i + 1} / ${content.gallery.length}`)).toBeVisible();
        const photo = viewer.getByRole('img', { name: item.alt });
        await expect.poll(() => photo.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
        await page.waitForTimeout(500); // slide-in
        await expect(photo).toHaveCSS('object-fit', 'contain');
        const cropped = await photo.evaluate((el) => {
          const stage = el.closest('[role=dialog]').children[1].getBoundingClientRect();
          const r = el.getBoundingClientRect();
          return Math.max(0, stage.top - r.top, r.bottom - stage.bottom, -r.left, r.right - innerWidth);
        });
        expect(cropped, `${item.id} is cropped by this many px`).toBeLessThanOrEqual(1);
        await expect(viewer.getByText(item.caption)).toBeInViewport({ ratio: 1 });
        await viewer.getByRole('button', { name: 'Next photo' }).click();
      }
    });
  });
}

test.describe('the largest, sharpest iPhone', () => {
  test.use({ viewport: { width: 440, height: 754 }, deviceScaleFactor: 3 });

  test('downloads neither original photos nor the copies meant for big screens', async ({ page }) => {
    const heavy = [];
    page.on('request', (r) => /\/images\/fromme\/|-1600\.webp/.test(r.url()) && heavy.push(decodeURI(r.url())));
    for (const chapter of [3, 4, 7]) {
      await openChapter(page, chapter);
      for (const photo of await page.locator('main img').all()) {
        await photo.scrollIntoViewIfNeeded();
        await expect.poll(() => photo.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
      }
    }
    expect(heavy).toEqual([]);
  });
});

test('closed love notes keep their message secret, whatever the browser does with 3D', async ({ page }) => {
  await openChapter(page, 5);
  for (const { message } of content.loveReasons) await expect(page.getByText(message)).toBeHidden();
  await page.getByRole('button', { name: /^Love note 1/ }).click();
  await expect(page.getByText(content.loveReasons[0].message)).toBeVisible();
  await expect(page.getByText(content.loveReasons[1].message)).toBeHidden();
});

test('every chapter is comfortable at every phone width, upright and sideways', async ({ page }) => {
  for (let chapter = 1; chapter <= 7; chapter++) {
    await openChapter(page, chapter);
    for (const [width, height] of [...WIDTHS.map((w) => [w, 640]), [844, 340]]) {
      await page.setViewportSize({ width, height });
      const found = await page.evaluate(() => {
        const problems = [];
        const shown = (el) => el.checkVisibility({ visibilityProperty: true }) && !el.closest('.sr-only, .invisible');
        if (document.documentElement.scrollWidth > innerWidth) problems.push(`scrolls sideways (${document.documentElement.scrollWidth}px)`);
        for (const b of document.querySelectorAll('button')) {
          if (shown(b) && (b.offsetWidth < 44 || b.offsetHeight < 44)) problems.push(`small button ${b.offsetWidth}×${b.offsetHeight}: ${b.getAttribute('aria-label') ?? b.textContent}`);
        }
        const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) {
          const el = texts.currentNode.parentElement;
          if (!texts.currentNode.textContent.trim() || !shown(el)) continue;
          if (parseFloat(getComputedStyle(el).fontSize) < 11) problems.push(`tiny text: ${texts.currentNode.textContent}`);
        }
        return problems;
      });
      expect(found, `chapter ${chapter} at ${width}×${height}`).toEqual([]);
    }
  }
});
