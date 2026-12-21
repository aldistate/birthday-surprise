# A Little World Made for You — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> Executed with **superpowers:executing-plans** (inline), TDD per task, one whole-project review at the end.
> **No commit steps:** the owner does all git operations by hand.

**Goal:** A seven-chapter, static, romantic birthday website whose personal content all lives in one config file.

**Architecture:** Single-page React app. `ExperienceContext` holds the chapter index (persisted in `localStorage`); `MusicContext` owns one `<audio>` at the root. Chapters 2–7 are `React.lazy` modules swapped with `AnimatePresence`. Every image goes through one `Photo` component.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), framer-motion 15, lucide-react, @fontsource (Cormorant Garamond, DM Sans), Vitest 5 + Testing Library + jsdom, @playwright/test 1.66 with `channel: 'msedge'`.

**Spec:** `docs/plans/2026-12-20-birthday-surprise-design.md`

## Global Constraints

- Colours exactly: blush #F4DDE2, cream #FFF9F2, rose #C98798, gold #C5A46D, cocoa #59464A, white #FFFFFF; text accents only rose-deep #8F5566 / gold-deep #7D6033.
- Fonts: Cormorant Garamond (headings), DM Sans (body), self-hosted.
- Fixed copy: "For My Dearest Love", "I have something special prepared just for you.", "Open Your Surprise", "If I could choose again, I would still choose you. Every single time.", "Happy Birthday, My Love.", tagline "A little surprise, made with all my love.", date "31 May 2027".
- No personal string, image path or music path hard-coded in a component — all from `src/data/birthday-content.js`.
- Placeholder text uses `[Square brackets]`; placeholder photos have `isPlaceholder: true`.
- Photos: Unsplash, non-premium only, no identifiable faces, stored in `public/images/placeholders/`.
- Respect `prefers-reduced-motion` everywhere (MotionConfig `reducedMotion="user"` + CSS media query).
- No backend, no router, no extra dependencies beyond the stack above.

## Review Focus

1. `localStorage` blocked or holding junk (Safari private mode, old key) → app still opens at Chapter 1 without throwing. (Task 1 tests)
2. Owner swaps in a photo path with a typo → soft floral fallback, never a broken-image icon. (Task 2 tests)
3. Music file missing / `music.src` empty → no music button, no unhandled promise rejection, site works. (Task 4 tests)
4. Rapid double tap on Next / Open → advances exactly one chapter, never skips. (Task 3 tests)
5. Long names/captions on a 360 px phone → no horizontal overflow. (Task 11 E2E)

---

### Task 1: Scaffold, design tokens, progress storage

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `.env`, `.gitignore`, `src/main.jsx`, `src/index.css`, `src/lib/progress.js`
- Test: `src/lib/progress.test.js`, `src/test/setup.js`

**Interfaces:**
- Produces: `loadChapter(total: number): number`, `saveChapter(index: number): void`, `clearProgress(): void`, `STORAGE_KEY = 'alwmfy:progress:v1'`.
- Produces CSS tokens: `--color-blush|cream|rose|gold|cocoa|rose-deep|gold-deep`, `--font-serif`, `--font-sans` (Tailwind classes `bg-cream`, `text-rose-deep`, `font-serif`, …).

- [ ] **Step 1: Write failing tests** — `loadChapter(7)` returns 0 when nothing stored; returns 3 after `saveChapter(3)`; returns 0 for stored `'{bad json'`, for `{chapter: 99}`, `{chapter: -1}`, `{chapter: 'x'}`; returns 0 and does not throw when `localStorage.getItem` throws; `saveChapter` does not throw when `setItem` throws; `clearProgress()` then `loadChapter(7)` → 0.
- [ ] **Step 2: Run** `npx vitest run src/lib/progress.test.js` → FAIL (module missing).
- [ ] **Step 3: Implement** progress.js with try/catch around every storage call; store `JSON.stringify({ chapter })`.
- [ ] **Step 4: Run** → PASS. `npm run build` → succeeds.

### Task 2: Assets, content config, Photo and ornaments

**Files:**
- Create: `public/images/placeholders/*.jpg` (cover, birthday, memory-01…06, wedding, closing), `public/images/memories/.gitkeep`, `public/music/placeholder-melody.wav`, `public/favicon.svg`
- Create: `src/data/birthday-content.js`, `src/components/Photo.jsx`, `src/components/Ornaments.jsx`, `src/components/FloatingPetals.jsx`, `src/components/ChapterHeader.jsx`
- Test: `src/data/birthday-content.test.js`, `src/components/Photo.test.jsx`

**Interfaces:**
- Produces `birthdayContent` with keys: `wifeName, husbandName, birthdayDate, opening{title,message,buttonLabel}, birthday{heading,wishPrompt,wishButton,blowPrompt,message,signature,image}, gallery[{id,image,caption,date,isPlaceholder}], timeline[{id,date,title,description,image|null}], loveReasons[{id,message}], letter{greeting,paragraphs[],closing,signature}, finalMessage{quote,heading,signature,image}, music{src,title,volume}`. Every image object/entry: `{ image|src, alt, isPlaceholder }`.
- Produces `<Photo src alt isPlaceholder className imgClassName />`, `<Divider />`, `<FloralSprig />`, `<FloatingPetals count />`, `<ChapterHeader number title subtitle />` (heading gets `id="chapter-heading"`, `tabIndex={-1}`).

- [ ] **Step 1: Write failing tests** — content: every gallery/timeline/final/birthday image path starts with `/images/` and the file exists under `public/`; `music.src` file exists; gallery ids unique; required keys non-empty. Photo: renders `<img alt>` with `loading="lazy"`; shows text "Placeholder photo" only when `isPlaceholder`; after `fireEvent.error(img)` shows role `img` fallback with the alt text and no `<img>`.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3:** Download photos (search script in scratchpad, filter `premium/plus`, verify each by eye, record id + photographer + URL for the asset guide); synthesise original music-box loop (Node, 22.05 kHz mono WAV, ~30 s); write config and components.
- [ ] **Step 4: Run** → PASS.

### Task 3: Experience state, chapter shell and navigation

**Files:**
- Create: `src/context/ExperienceContext.jsx`, `src/chapters/index.js`, `src/components/ChapterNav.jsx`, `src/App.jsx`
- Test: `src/context/ExperienceContext.test.jsx`, `src/App.test.jsx`

**Interfaces:**
- Consumes: Task 1 progress API.
- Produces: `useExperience() → { chapter, total, next(), prev(), goTo(i), restart() }`; `CHAPTERS = [{ id, title, Component }]` (titles: The Invitation, Happy Birthday, My Love, Our Beautiful Memories, Our Story, Things I Love About You, A Letter from My Heart, Forever and Always).

- [ ] **Step 1: Write failing tests** — starts at stored chapter; `next()` saves; `prev()` at 0 stays 0; `next()` at last stays last; two `next()` calls within 600 ms advance once (fake timers), after 600 ms a second call advances; `restart()` → 0 and storage cleared; App: nav hidden on chapter 0, shows "Chapter 3 of 7" + title on chapter 2, Previous/Next buttons work, Next absent on last chapter.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** context with a ref-based 600 ms navigation lock; App with `MotionConfig reducedMotion="user"`, `AnimatePresence mode="wait"`, `Suspense`, scroll-to-top + focus `#chapter-heading` after change.
- [ ] **Step 4: Run** → PASS.

### Task 4: Music

**Files:**
- Create: `src/context/MusicContext.jsx`, `src/components/MusicToggle.jsx`
- Test: `src/context/MusicContext.test.jsx`

**Interfaces:**
- Produces: `useMusic() → { status: 'idle'|'playing'|'paused'|'unavailable', toggle(), play() }`.

- [ ] **Step 1: Write failing tests** (mock `HTMLMediaElement.prototype.play/pause`) — no play before interaction; first `pointerdown` on document calls play once; pointerdown on the toggle itself doesn't double-toggle; toggle pauses and stores `musicOff`; with `musicOff` stored, first interaction does not play; audio `error` event → toggle not rendered; empty `src` → toggle not rendered; rejected `play()` → status `paused`, no unhandled rejection.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** (volume from config, `loop`, `preload="none"`). **Step 4: Run** → PASS.

### Task 5: Chapter 1 — The Invitation

**Files:** Create `src/chapters/Invitation.jsx`. Test `src/chapters/Invitation.test.jsx`.

- [ ] **Step 1: Failing test** — renders the three fixed strings; clicking "Open Your Surprise" calls `next` once after the opening sequence (fake timers, ≤ 2.2 s); button disabled while opening.
- [ ] **Step 2–4:** Run → FAIL, implement CSS envelope (back, letter card, front pocket clip-path, flap rotateX, ribbon, gold seal), run → PASS.

### Task 6: Chapter 2 — Birthday, cake, confetti

**Files:** Create `src/chapters/Birthday.jsx`, `src/components/Cake.jsx`, `src/components/Confetti.jsx`. Test `src/chapters/Birthday.test.jsx`.

- [ ] **Step 1: Failing test** — shows heading, wife's name, "31 May 2027", wish prompt; "I've made my wish" shows blow prompt; button "Blow out the candle" → message text visible, candle button gone/disabled; confetti not rendered under reduced motion.
- [ ] **Step 2–4:** Run → FAIL, implement (SVG cake, flame flicker keyframes, smoke wisp, ~36-piece framer-motion confetti), run → PASS.

### Task 7: Chapter 3 — Memories and Lightbox

**Files:** Create `src/chapters/Memories.jsx`, `src/components/Lightbox.jsx`. Test `src/chapters/Memories.test.jsx`.

**Interfaces:** `<Lightbox items index onClose onIndexChange />`.

- [ ] **Step 1: Failing test** — one polaroid per gallery item with caption; clicking card 1 opens dialog `aria-modal` showing caption 1 and "1 / N"; Next → 2; Previous from 1 → N (wrap); ArrowRight key → next; Escape closes and focus returns to card 1.
- [ ] **Step 2–4:** Run → FAIL, implement (drag="x" swipe with 60 px threshold, body scroll lock), run → PASS.

### Task 8: Chapters 4 and 5 — Story timeline, Love notes

**Files:** Create `src/chapters/Story.jsx`, `src/chapters/LoveNotes.jsx`. Test `src/chapters/Story.test.jsx`, `src/chapters/LoveNotes.test.jsx`.

- [ ] **Step 1: Failing tests** — Story: every timeline title/date rendered, `<img>` only for items with an image. LoveNotes: one button per reason with `aria-pressed="false"`; click → `aria-pressed="true"` and message visible to accessibility tree; Enter key flips too.
- [ ] **Step 2–4:** Run → FAIL, implement, run → PASS.

### Task 9: Chapters 6 and 7 — Letter, Forever

**Files:** Create `src/chapters/Letter.jsx`, `src/hooks/useTypewriter.js`, `src/chapters/Forever.jsx`. Test `src/chapters/Letter.test.jsx`, `src/chapters/Forever.test.jsx`.

**Interfaces:** `useTypewriter(text: string, { speed: number, enabled: boolean }) → { shown: string, done: boolean, skip() }`.

- [ ] **Step 1: Failing tests** — Letter: initially shows partial text; after advancing timers text grows; "Skip animation" shows the full last paragraph and hides the skip button; full text in an sr-only node from the start; reduced motion → full text immediately. Forever: shows quote and "Happy Birthday, My Love."; "Revisit Our Memories" → `goTo(2)`; "Restart the Surprise" → `restart()`.
- [ ] **Step 2–4:** Run → FAIL, implement, run → PASS.

### Task 10: SEO, Netlify, build

**Files:** Modify `index.html`; create `netlify.toml`.

- [ ] Title, description, OG/Twitter tags, `theme-color`, favicon, `og:image` = `%VITE_SITE_URL%/images/placeholders/cover-placeholder.jpg`, `robots noindex`.
- [ ] `netlify.toml`: `command = "VITE_SITE_URL=$URL npm run build"`, `publish = "dist"`, `NODE_VERSION = "22"`, long cache headers for `/assets/*`.
- [ ] Run `npm run build` → success; `dist/index.html` has no `%VITE_` left.

### Task 11: Browser verification in Microsoft Edge

**Files:** Create `playwright.config.js`, `e2e/journey.spec.js`.

- [ ] Projects: `edge-mobile` (390×844, touch, isMobile) and `edge-desktop` (1440×900), `channel: 'msedge'`, `webServer: npm run build && npm run preview`.
- [ ] Spec: walk all 7 chapters (open envelope → wish → candle → lightbox next/prev/close → flip a card → skip letter → revisit → restart); reload mid-way keeps chapter; music `paused === false` after opening; no console errors; no responses ≥ 400; `scrollWidth <= innerWidth` on every chapter; screenshots per chapter to `test-results/screens/`.
- [ ] Run `npx playwright test` → all pass; review every screenshot by eye, fix visual issues, re-run.

### Task 12: Docs, review, verification

**Files:** Create `README.md`, `docs/ASSET-GUIDE.md`.

- [ ] README: what it is, run locally, edit content, replace photos/music, test commands, manual Netlify deploy (drag-and-drop `dist` and Git-based), removing `noindex`.
- [ ] ASSET-GUIDE: folders, placeholder table with Unsplash URL + photographer + licence, how to swap, recommended sizes/formats, music licensing note.
- [ ] Code review via superpowers:requesting-code-review; fix findings; re-run `npm test`, `npm run build`, `npx playwright test`.
