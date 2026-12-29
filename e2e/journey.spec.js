import { test, expect } from '@playwright/test';
import { birthdayContent as content } from '../src/data/birthday-content.js';

const KEY = 'alwmfy:progress:v1';
const heading = (page, name) => page.getByRole('heading', { level: 1, name });
const nextChapter = (page) => page.getByRole('button', { name: 'Next chapter' }).click();
const audioPaused = (page) => page.evaluate(() => document.querySelector('audio')?.paused);

// Collects everything that would mean "something is broken" for the person opening the site.
function watch(page) {
  const problems = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('response', (r) => r.status() >= 400 && problems.push(`HTTP ${r.status()} ${r.url()}`));
  // ERR_ABORTED = a request cancelled by our own reload/navigation (e.g. streaming music); missing files show up as HTTP 404 above.
  page.on('requestfailed', (r) => r.failure()?.errorText !== 'net::ERR_ABORTED' && problems.push(`failed: ${r.url()} ${r.failure()?.errorText}`));
  return problems;
}

async function startAt(page, chapter) {
  await page.goto('/');
  await page.evaluate(([k, c]) => localStorage.setItem(k, JSON.stringify({ chapter: c })), [KEY, chapter]);
  await page.reload();
}

async function expectNoSidewaysScroll(page) {
  const { scroll, view } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, view: window.innerWidth }));
  expect(scroll, 'page must not scroll sideways').toBeLessThanOrEqual(view);
}

async function screenshot(page, testInfo, name) {
  await page.screenshot({ path: `test-results/screens/${testInfo.project.name}/${name}.png`, fullPage: true });
}

test('the whole surprise, from envelope to forever', async ({ page }, testInfo) => {
  const problems = watch(page);
  const musicRequests = [];
  page.on('request', (r) => r.url().includes('/music/') && musicRequests.push(r.url()));

  // Chapter 1 — nothing plays before she touches anything
  await page.goto('/');
  await expect(heading(page, 'For My Dearest Love')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Chapters' })).toHaveCount(0);
  await page.waitForTimeout(1500);
  expect(await audioPaused(page)).toBe(true);
  expect(musicRequests, 'no music is fetched before the first tap').toEqual([]);
  await expectNoSidewaysScroll(page);
  await screenshot(page, testInfo, '1-invitation');

  await page.getByRole('button', { name: 'Open Your Surprise' }).click();
  await expect.poll(() => audioPaused(page), { message: 'music starts with the first tap' }).toBe(false);
  await expect(page.getByRole('button', { name: 'Pause music' })).toBeVisible();

  // Chapter 2 — wish, candle, confetti, message
  await expect(heading(page, 'Happy Birthday, My Love')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Chapters' })).toContainText('Chapter 2 of 7');
  await page.evaluate(() => (window.__audio = document.querySelector('audio')));
  await page.getByRole('button', { name: "I've made my wish" }).click();
  await page.getByRole('button', { name: 'Blow out the candle' }).click();
  await expect(page.getByTestId('confetti')).toBeAttached();
  await expect(page.getByText(content.birthday.message[0])).toBeVisible();
  await expectNoSidewaysScroll(page);
  await page.waitForTimeout(1500);
  await screenshot(page, testInfo, '2-birthday');

  // Chapter 3 — every photo loads; lightbox buttons, keys, swipe
  await nextChapter(page);
  await expect(heading(page, 'Our Beautiful Memories')).toBeVisible();
  const cards = page.getByRole('button', { name: /^View photo/ });
  await expect(cards).toHaveCount(6);
  for (const card of await cards.all()) await card.scrollIntoViewIfNeeded();
  await expect
    .poll(() => page.evaluate(() => [...document.querySelectorAll('main li img')].map((i) => i.complete && i.naturalWidth > 0)))
    .toEqual([true, true, true, true, true, true]);
  await expectNoSidewaysScroll(page);
  await screenshot(page, testInfo, '3-memories');

  await cards.first().click();
  const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(viewer.getByText('1 / 6')).toBeVisible();
  await viewer.getByRole('button', { name: 'Next photo' }).click();
  await expect(viewer.getByText('2 / 6')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.getByText('1 / 6')).toBeVisible();
  await viewer.getByRole('button', { name: 'Previous photo' }).click();
  await expect(viewer.getByText('6 / 6')).toBeVisible();
  // swipe left = next (wraps 6 → 1)
  const current = viewer.getByRole('img', { name: content.gallery.at(-1).alt }); // photo 6; photo 1 may still be fading out
  await page.waitForTimeout(500);
  const box = await current.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 180, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(viewer.getByText('1 / 6')).toBeVisible();
  await page.waitForTimeout(500);
  await screenshot(page, testInfo, '3b-lightbox');
  await page.keyboard.press('Escape');
  await expect(viewer).toHaveCount(0);

  // Chapter 4 — timeline
  await nextChapter(page);
  await expect(heading(page, 'Our Story')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(content.timeline.length);
  await expectNoSidewaysScroll(page);
  await screenshot(page, testInfo, '4-story');

  // Chapter 5 — love notes flip
  await nextChapter(page);
  await expect(heading(page, 'Things I Love About You')).toBeVisible();
  const note = page.getByRole('button', { name: /^Love note 1/ });
  await note.click();
  await expect(note).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(900);
  await expectNoSidewaysScroll(page);
  await screenshot(page, testInfo, '5-love-notes');

  // Chapter 6 — typewriter + skip
  await nextChapter(page);
  await expect(heading(page, 'A Letter from My Heart')).toBeVisible();
  await expect(page.getByTestId('typed-letter')).not.toContainText(content.letter.paragraphs.at(-1));
  await page.getByRole('button', { name: 'Skip animation' }).click();
  await expect(page.getByTestId('typed-letter')).toContainText(content.letter.paragraphs.at(-1));
  await expect(page.getByText('Forever yours,').last()).toBeVisible();
  await expectNoSidewaysScroll(page);
  await screenshot(page, testInfo, '6-letter');

  // Chapter 7 — finale; music is the same element and still playing (never restarted)
  await nextChapter(page);
  await expect(heading(page, 'Forever and Always')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next chapter' })).toHaveCount(0);
  expect(await page.evaluate(() => document.querySelector('audio') === window.__audio)).toBe(true);
  expect(await audioPaused(page)).toBe(false);
  await page.getByRole('button', { name: 'Revisit Our Memories' }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  await expectNoSidewaysScroll(page);
  await screenshot(page, testInfo, '7-forever');

  await page.getByRole('button', { name: 'Revisit Our Memories' }).click();
  await expect(heading(page, 'Our Beautiful Memories')).toBeVisible();

  // music pause/resume from the persistent control
  await page.getByRole('button', { name: 'Pause music' }).click();
  expect(await audioPaused(page)).toBe(true);
  await page.getByRole('button', { name: 'Play music' }).click();
  await expect.poll(() => audioPaused(page)).toBe(false);

  expect(problems).toEqual([]);
});

test('refresh keeps her place, and nothing is skipped on a double tap', async ({ page }) => {
  const problems = watch(page);
  await startAt(page, 1);
  await expect(heading(page, 'Happy Birthday, My Love')).toBeVisible();
  await page.getByRole('button', { name: 'Next chapter' }).dblclick();
  await expect(page.getByRole('navigation', { name: 'Chapters' })).toContainText('Chapter 3 of 7');
  await page.waitForTimeout(800);
  await expect(page.getByRole('navigation', { name: 'Chapters' })).toContainText('Chapter 3 of 7');

  await page.reload();
  await expect(heading(page, 'Our Beautiful Memories')).toBeVisible();
  await page.getByRole('button', { name: 'Previous chapter' }).click();
  await expect(heading(page, 'Happy Birthday, My Love')).toBeVisible();
  await page.getByRole('button', { name: 'Previous chapter' }).click();
  await expect(heading(page, 'For My Dearest Love')).toBeVisible();
  expect(problems).toEqual([]);
});

test('restart from the final chapter returns to the invitation', async ({ page }) => {
  const problems = watch(page);
  await startAt(page, 6);
  await expect(heading(page, 'Forever and Always')).toBeVisible();
  await page.getByRole('button', { name: 'Restart the Surprise' }).click();
  await expect(heading(page, 'For My Dearest Love')).toBeVisible();
  await page.reload();
  await expect(heading(page, 'For My Dearest Love')).toBeVisible();
  expect(await page.evaluate((k) => localStorage.getItem(k), KEY)).toBeNull();
  expect(problems).toEqual([]);
});

test.describe('small phones (360 px)', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('no chapter scrolls sideways, even with a long name and caption', async ({ page }) => {
    const problems = watch(page);
    const titles = ['For My Dearest Love', 'Happy Birthday, My Love', 'Our Beautiful Memories', 'Our Story', 'Things I Love About You', 'A Letter from My Heart', 'Forever and Always'];
    for (const [i, title] of titles.entries()) {
      await startAt(page, i);
      await expect(heading(page, title)).toBeVisible();
      if (i === 1) {
        await page.getByText(content.wifeName).evaluate((el) => (el.textContent = 'Anastasia Kusumawardhani Prameswari-Wijayakusuma'));
      }
      if (i === 2) {
        await page.getByText(content.gallery[0].caption).evaluate((el) => (el.textContent = 'Honeymoon-in-Labuan-Bajo-the-unforgettable-evening'));
      }
      await expectNoSidewaysScroll(page);
    }
    expect(problems).toEqual([]);
  });
});

test.describe('long love notes on a 360 px phone', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('a long note stays inside its card', async ({ page }) => {
    const problems = watch(page);
    await startAt(page, 4);
    await expect(heading(page, 'Things I Love About You')).toBeVisible();
    const long =
      'The way you hum while you cook, how you remember every little thing about the people you love, and how calm I feel the moment you hold my hand. I notice it every single day.';
    await page.getByText(content.loveReasons[0].message).evaluate((el, text) => (el.textContent = text), long);
    const card = page.getByRole('button', { name: /^Love note 1/ });
    await card.click();
    await page.waitForTimeout(1000);
    const c = await card.boundingBox();
    const t = await page.getByText(long).boundingBox();
    expect(t.y, 'note starts inside the card').toBeGreaterThanOrEqual(c.y);
    expect(t.y + t.height, 'note ends inside the card').toBeLessThanOrEqual(c.y + c.height);
    await expectNoSidewaysScroll(page);
    expect(problems).toEqual([]);
  });
});

test('a missing photo or music file never breaks the page', async ({ page }) => {
  // no small copies at all: photo 1 still has its original, photo 2 has nothing left
  await page.route('**/images/optimized/**', (r) => r.fulfill({ status: 404, body: '' }));
  await page.route(`**${encodeURI(content.gallery[1].image)}`, (r) => r.fulfill({ status: 404, body: '' }));
  await page.route('**/music/**', (r) => r.fulfill({ status: 404, body: '' }));
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));

  await startAt(page, 2);
  await expect(heading(page, 'Our Beautiful Memories')).toBeVisible();
  const original = page.getByRole('img', { name: content.gallery[0].alt });
  await expect.poll(() => original.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('img', { name: content.gallery[1].alt }).scrollIntoViewIfNeeded();
  await expect(page.getByText('photo coming soon')).toHaveCount(1);
  await expect(page.getByRole('img', { name: content.gallery[1].alt })).toBeVisible();

  await page.getByRole('button', { name: 'Next chapter' }).click(); // first tap tries the (missing) music
  await expect(heading(page, 'Our Story')).toBeVisible();
  await expect(page.getByRole('button', { name: /music/i })).toHaveCount(0);
  await page.getByRole('button', { name: 'Next chapter' }).click();
  await expect(heading(page, 'Things I Love About You')).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test('a chapter that fails to load shows a gentle page, not a blank screen', async ({ page }) => {
  await page.route('**/assets/LoveNotes-*.js', (r) => r.fulfill({ status: 404, body: '' }));
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));

  await startAt(page, 3);
  await expect(heading(page, 'Our Story')).toBeVisible();
  await page.getByRole('button', { name: 'Next chapter' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /didn.t open as planned/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Chapters' })).toContainText('Chapter 5 of 7');

  await page.getByRole('button', { name: 'Next chapter' }).click(); // the rest of the journey still works
  await expect(heading(page, 'A Letter from My Heart')).toBeVisible();
  await page.getByRole('button', { name: 'Previous chapter' }).click();
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(heading(page, 'For My Dearest Love')).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no confetti, and the letter is shown in full at once', async ({ page }) => {
    const problems = watch(page);
    await startAt(page, 1);
    await page.getByRole('button', { name: "I've made my wish" }).click();
    await page.getByRole('button', { name: 'Blow out the candle' }).click();
    await expect(page.getByText(content.birthday.message[0])).toBeVisible();
    await expect(page.getByTestId('confetti')).toHaveCount(0);

    await startAt(page, 5);
    await expect(page.getByTestId('typed-letter')).toContainText(content.letter.paragraphs.at(-1));
    await expect(page.getByRole('button', { name: 'Skip animation' })).toHaveCount(0);
    expect(problems).toEqual([]);
  });
});
