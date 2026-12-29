# Mobile-First (iPhone) Optimization and Custom Cake Photo — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> **No commit steps:** the owner does all git operations by hand. **No approval stops:** the owner opted out.

**Goal:** The site feels made for an iPhone (then Android, tablet, desktop), its photos load fast, and Chapter 2 shows a cake image made for this site.

**Architecture:** Phone-first adjustments inside the existing components; `sm:` and larger keep today's design. Photos keep their configured paths: a script writes small WebP copies plus a manifest, and `Photo` picks from it.

**Tech Stack:** React 19, Vite 8, Tailwind 4, framer-motion, Vitest, Playwright (Edge + WebKit). New dev dependency: `sharp` (image resizing only, never shipped to the browser).

**Spec:** the owner's brief of 2026-12-29 (mobile/iOS + cake), sections 1–6.

## Global Constraints

- No change to words, ids, dates, order, photo paths, `localStorage` keys, Netlify config. Only `birthday.image` may change in `src/data/birthday-content.js`.
- Original photos stay untouched; no photo leaves this computer.
- Look stays: blush, cream, dusty rose, champagne gold; same fonts; same animations.
- Touch targets at least 44 × 44 px; no label under 11 px.
- Music only starts after a tap and is never restarted by navigation.

## Evidence (WebKit, viewport as Safari leaves it with its bars showing)

| Screen | Problem | Measured |
|---|---|---|
| Ch 1 | "Open Your Surprise" is below the fold | bottom edge 713 of 664 px (390 wide), 703 of 553 (375 wide) |
| Ch 2 | after the candle, the page jumps to the middle of the card | card top at −157 px: photo and first lines skipped |
| Ch 3 | full-screen photo is cropped | 39 to 72 px cut off |
| Ch 3 | captions squeezed into two narrow columns | 15 px text, about 14 characters a line at 320 px |
| Ch 5 | closed cards depend on 3D support to hide the message | mirrored text visible where 3D is missing |
| All | labels of 8.8 to 10 px; text shows through the chapter bar; hover colour sticks after a tap | audit |
| Ch 4 | 11.5 MB wedding photo; 18.5 MB of photos in use | file sizes |

## Review Focus

1. A new photo is added without running the script → original is shown, `npm test` says what to run.
2. An optimized file is missing online → original, then the floral tile.
3. Phone turned sideways (notch left/right) → nothing under the notch, no sideways scroll.
4. She leaves Safari while the song plays → it pauses, and continues when she returns; a song she paused stays paused.
5. Reduced motion → still no confetti, petals or typing.

---

### Task 1: Tests that describe the iPhone experience

**Files:** Create `e2e/iphone.spec.js`; modify `playwright.config.js` (project `iphone-webkit`), `src/components/Photo.test.jsx`, `src/context/MusicContext.test.jsx`, `src/data/birthday-content.test.js`, `src/chapters/LoveNotes.test.jsx`

- [x] E2E at 390×664, 375×553 and 320×568: open button fully visible; card top on screen after the candle; whole photo and caption visible in the viewer; closed notes not visible; every button ≥ 44 px; no text under 11 px; no sideways scroll, also at 844×340.
- [x] Unit: `Photo` uses `srcset` from the manifest, falls back to the original, then to the tile; music pauses when the page is hidden and resumes; every configured photo is in the manifest.
- [x] Run them. Expected: FAIL for the reasons in the table above.

### Task 2: Photos

**Files:** Create `scripts/optimize-images.mjs`, `src/data/image-manifest.json`, `public/images/optimized/*.webp`; modify `src/components/Photo.jsx`, its five callers, `package.json` (`npm run images`)

- [x] Script reads the config, writes 480/1080/1600 px WebP (never upscaled) and the manifest `{ [src]: { base, widths, bytes } }`.
- [x] `Photo` gets `sizes` and `priority`; the first photo on screen loads eagerly, the rest lazily.

### Task 3: Layout, touch and iOS details

**Files:** Modify `src/chapters/*.jsx`, `src/components/{Lightbox,ChapterNav,MusicToggle}.jsx`, `src/index.css`

- [x] Ch 1 sizes follow the visible height (`svh`) on phones. Ch 2 scrolls to the top of the card. Ch 3 one large polaroid per row on phones. Viewer fits photo and caption. Ch 5 faces hidden with `visibility` as well.
- [x] Safe areas on all four sides; round 44 px music button on phones; solid chapter bar; hover styles only for devices that hover; `touch-action: manipulation`.
- [x] Remove two effects that repaint constantly for almost no visible gain: full-screen `mix-blend-mode` and the `drop-shadow` filter around the flickering cake.

### Task 4: Music on iPhone

**Files:** Modify `src/context/MusicContext.jsx`

- [x] Pause on `visibilitychange` hidden, resume when visible if it was playing.

### Task 5: The cake

**Files:** Create `public/images/birthday/romantic-birthday-cake.jpg`; modify `birthday.image` in the content file, `docs/ASSET-GUIDE.md`

- [x] Generate locally with an open model, compare several, check the best at phone size, integrate, describe what is really in the picture. The stock photo stays on disk.

### Task 6: Verify and review

- [x] Unit suite, build, all E2E in Edge and WebKit, audit at every width in the brief, Lighthouse before/after, content proven unchanged, one independent review, README and asset guide updated.

## Result (2026-12-29)

Photos downloaded across all chapters on a 3x phone: about 18.6 MB before, 2.1 MB after. 71 unit tests and 40 browser tests pass
(Edge and Playwright WebKit). Not tested on a real iPhone. Added on the way: opening fonts are preloaded (layout shift 0.021 → 0),
and the word being typed in Chapter 6 no longer jumps between lines.
