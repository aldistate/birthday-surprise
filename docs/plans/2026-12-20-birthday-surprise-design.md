# A Little World Made for You — Design

> "A little surprise, made with all my love."
> Birthday: 31 May 2027. Written 2026-12-21 (file name dated as requested).

## Intent

A husband's birthday gift to his wife: a small, private website she opens like a
letter and reads chapter by chapter. Success means it feels intimate, premium and
calm — closer to a hand-bound keepsake than to an app. It must also be easy for
him to fill in later: one content file, one photo folder, no code changes.

## Goals

- Seven chapters revealed one at a time (Invitation → Birthday → Memories → Story →
  Love Notes → Letter → Forever).
- Every personal string, photo path and the music path live in
  `src/data/birthday-content.js`.
- Works with zero real content: tasteful placeholder photos (marked as such) and
  bracketed placeholder text, so the whole journey can be tested today.
- Mobile-first (she will most likely open a link on her phone), still lovely on desktop.
- Static build, deployable to Netlify by hand.

## Non-goals

- Backend, database, accounts, analytics, CMS, i18n framework, routing library.
- Countdown / date-locking before 31 May (not requested).
- Microphone "blow out the candle" detection.

## Anti-goals (would be a failure even if it works)

- Looks like a dashboard, a template, or "pink overload".
- Busy animation: everything moves slowly and rarely; motion is decoration, not noise.
- Invented personal facts: no fake dates, stories, names or photos of strangers
  presented as the couple.
- Music that blares on load, or a broken player when the file is missing.

## Constraints

- Stack (empty repo → user's default): React + Vite + Tailwind CSS + Framer Motion
  + Lucide React. Versions resolved from npm on 2026-12-21: React 19, Vite 8,
  Tailwind 4 (CSS-first `@theme`), framer-motion 15, lucide-react, Vitest, Playwright.
- Fonts self-hosted via `@fontsource` (Cormorant Garamond, DM Sans) — no runtime
  dependency on Google Fonts.
- Photos downloaded once from Unsplash (free Unsplash License only; Unsplash+ items
  filtered out) and stored locally. No people's faces; silhouettes only.
- Music: no copyrighted downloads. A short **original** music-box melody is synthesised
  locally as a placeholder so the player can be tested; the husband drops in his song.
- No git operations, no deployment (user rule).

## Approaches considered

1. **Single-page state machine (chosen).** One `chapter` index in a React context,
   persisted to `localStorage`, chapters lazy-loaded with `React.lazy`, transitions via
   `AnimatePresence`. One audio element at the root, so music never restarts.
   Smallest, matches "simple state management", no router needed.
2. **Router per chapter (`/chapter/3`).** Shareable deep links and native back button,
   but adds a dependency, needs SPA fallback config, and deep links work against the
   "unwrap in order" experience.
3. **Long scroll page with scroll-snap.** Least code, but chapters are no longer
   "opened one by one", progress persistence is fuzzy, and the envelope/candle moments
   lose their gate.

Approach 1 fits the gift best: it controls pacing, and it is the least code.

## Experience

Shared chrome (all chapters except the Invitation):

- Fixed top-right **music button** (play/pause, three animated bars while playing,
  hidden entirely if no music file is configured or the file fails to load).
- Fixed bottom **chapter bar**: Previous · "Chapter III of VII — Our Beautiful
  Memories" with a thin gold progress line · Next. Safe-area aware, large tap targets.
- Chapter change: fade + slight rise (opacity-only under reduced motion), scroll to
  top, focus moves to the chapter heading.

```
┌───────────────────────────── ♪ ┐
│        CHAPTER III             │
│   Our Beautiful Memories       │
│      ─── ❀ ───                 │
│  [polaroid] [polaroid]         │
│  [polaroid] [polaroid]         │
├────────────────────────────────┤
│ ‹ Prev   III / VII ━━━━──  Next ›│
└────────────────────────────────┘
```

1. **The Invitation** — warm cream, floating petals, CSS envelope with a pink satin
   ribbon and gold wax seal. "For My Dearest Love" / "I have something special prepared
   just for you." / **Open Your Surprise**. Click: ribbon slips away, seal lifts, flap
   opens, a card rises, then Chapter 2. The click is also the first user gesture that
   starts music.
2. **Happy Birthday, My Love** — heading, wife's name, "31 May 2027" with gold divider.
   SVG two-tier cake with one candle. Step 1 "Close your eyes and make a wish" →
   button "I've made my wish". Step 2 "Now blow out the candle" → tap the flame
   (the candle is a real `<button>`). Flame dims, smoke wisp, confetti in palette
   colours, then the birthday message card with an optional photo.
3. **Our Beautiful Memories** — scrapbook grid of polaroids (white frame, washi tape,
   slight rotations, Cormorant italic captions, optional date). Lightbox: previous/next
   (wraps), counter, Esc/arrow keys, swipe on touch, focus trapped and restored.
4. **Our Story** — vertical gold timeline; alternates left/right on desktop, single
   column on mobile. Each item: date, title, description, optional image. Only facts
   that are certain are pre-filled (they met, they married, her birthday is 31 May
   2027); everything else is a bracketed prompt.
5. **Things I Love About You** — grid of cards; tap/Enter flips (3D on capable
   devices, cross-fade under reduced motion) to reveal the note.
6. **A Letter from My Heart** — cream paper with grain, floral corners, gold rule,
   typewriter reveal with blinking caret and a "Skip animation" button. Full text is
   always available to screen readers.
7. **Forever and Always** — soft pink gradient, petals, arched "best memory" photo,
   the two closing lines, signature, buttons **Revisit Our Memories** (→ Chapter 3) and
   **Restart the Surprise** (→ Chapter 1, progress reset).

## Visual system

| Token | Value | Use |
|---|---|---|
| blush | #F4DDE2 | primary pink surfaces |
| cream | #FFF9F2 | page background, paper |
| rose | #C98798 | ornaments, ribbon, borders (decorative only, 2.7:1) |
| gold | #C5A46D | seal, rules, flourishes (decorative only, 2.3:1) |
| cocoa | #59464A | body text, primary button (8.4:1 on cream) |
| rose-deep | #8F5566 | accent text (5.5:1 on cream) — derived for contrast |
| gold-deep | #7D6033 | eyebrow labels (5.6:1 on cream) — derived for contrast |

- Cormorant Garamond (400/500/600 + italic) for headings, captions, letter;
  DM Sans (variable) for body and UI. Eyebrows: DM Sans, uppercase, wide tracking.
- Paper grain: an inline SVG noise texture at very low opacity over the page.
- Ornaments are hand-drawn inline SVG (gold line sprigs, a petal shape), not icon fonts.
- Shadows soft and warm (`rgba(89,70,74,.12)`), radii modest, generous whitespace.

## Architecture

```
src/
  main.jsx, App.jsx          providers + chapter switcher + chrome
  index.css                  Tailwind import, @theme tokens, keyframes, grain
  data/birthday-content.js   ALL personal content (the only file to edit)
  lib/progress.js            load/save/clamp chapter in localStorage (safe if blocked)
  context/ExperienceContext  chapter index + next/prev/goTo/restart, persisted
  context/MusicContext       single <audio>, status, toggle, first-gesture start
  components/                Photo, PlaceholderBadge, Ornaments, FloatingPetals,
                             ChapterNav, MusicToggle, ChapterHeader, Confetti, Lightbox
  chapters/                  Invitation, Birthday, Memories, Story, LoveNotes,
                             Letter, Forever (2–7 lazy-loaded)
```

- **Photo** is the only way images render: lazy, async decode, subtle "Placeholder
  photo" badge when `isPlaceholder: true`, graceful floral fallback on load error.
- **Music**: `src` from config; play only after a user gesture; volume ~0.35; loop;
  a paused-by-user choice is remembered; `error` → control hidden, site unaffected.
- **Progress**: `{ chapter }` under one key; invalid/missing/blocked storage → chapter 1.
- **SEO**: title, description, Open Graph/Twitter tags, theme colour, SVG favicon.
  `og:image` is made absolute at Netlify build time (`VITE_SITE_URL=$URL`).
  `robots: noindex` by default — it is a private gift with personal names (documented
  how to remove).
- **Netlify**: `netlify.toml` with `npm run build`, publish `dist`, Node version pinned.
  No SPA redirect: the app has a single URL.

## Testing

- Vitest + Testing Library (jsdom): progress storage, navigation + persistence,
  candle flow, lightbox (open/next/prev/wrap/Esc), love-note flip, typewriter skip,
  Photo badge + error fallback, music start-on-gesture and missing-file behaviour,
  and a **content check** that every image/music path in the config exists in `public/`.
- Playwright driving installed **Microsoft Edge** (`channel: 'msedge'`) against the
  production build: full journey on a phone and a desktop viewport, refresh
  persistence, lightbox, music state, no console errors, no failed requests, plus
  screenshots that are reviewed by eye.

## Left to the builder (decided during implementation)

Exact SVG artwork, animation timings, number of placeholder photos/cards, copy of
small UI labels.
