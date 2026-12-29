# Romantic Copy Refinement — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> **No commit steps:** the owner does all git operations by hand. **No approval stops:** the owner opted out.

**Goal:** Replace every placeholder, Indonesian note and generic line on the site with sincere English copy from a husband to his wife.

**Architecture:** Words change only in `src/data/birthday-content.js`. Components, ids, keys, image paths and order stay as they are. Tests that pin old template text read from the config instead.

**Tech Stack:** React 19, Vite 8, Vitest 5, Playwright (installed Microsoft Edge).

**Spec:** the owner's brief of 2026-12-29 (sections 2–12), summarised under Global Constraints.

## Global Constraints

- All visitor-facing copy in natural English; American spelling ("favorite"); dates as `7 August 2014`.
- Never change: ids (`treasure`, `today`, every `moment`, `memory-0x`, `reason-0x`), keys, image paths, photo order, number of items, layout, styles, music, storage, Netlify config.
- Facts come only from the repo: the owner's Indonesian notes, the dates, and what is visible in each photo. No invented places, conversations, habits, money or family plans.
- The second timeline item stays the school's 17 August celebration, their first photo together.
- `treasure` keeps `date: null` (unknown) and its original subject, worshipping together.
- "If I could choose again, I would still choose you. Every single time." stays intact inside the final quote.
- No em dashes or repeated stock phrases in the personal copy.

## Voice, one feeling per chapter

| Chapter | Feeling | Built on |
|---|---|---|
| 2 | gratitude and prayer | first birthday since the wedding (6 June 2026) |
| 3 | small joys | the owner's own caption notes and the photos |
| 4 | how we got here | each date, place and photo |
| 5 | what I notice about you | the brief's themes; each note opens with a short title |
| 6 | a promise | letter outline in the brief, section 8 |
| 7 | choosing you | the fixed quote, looking forward |

## Review Focus

1. A long love note on a 360 px phone → stays inside its card (existing E2E, now fed by the config).
2. A letter with several paragraphs → typewriter finishes within a minute and keeps paragraph breaks (existing unit test plus browser check).
3. A caption cut to two lines on a polaroid → the visible part still reads well; full text in the lightbox (browser check).
4. A timeline item without a date → renders without breaking (Story test).
5. A `[placeholder]` left behind by a later edit → `npm test` names it (Task 1).

---

### Task 1: Tests describe the finished copy

**Files:** Modify `src/data/birthday-content.test.js`, `src/chapters/Story.test.jsx`, `src/chapters/Forever.noimage.test.jsx`, `e2e/journey.spec.js`

- [x] Add to the content test: no string in `birthdayContent` contains `[` … `]`; every gallery, timeline, birthday and closing `alt` is non-empty and unique.
- [x] Stop pinning `finalMessage.quote` / `heading` in the "fixed copy" test (the owner already edited the heading; `Forever.test.jsx` checks both are shown).
- [x] Allow `date: null` in the content test and in `Story.test.jsx`.
- [x] `Forever.noimage.test.jsx` and `e2e/journey.spec.js` read expected text, alts and counts from the config.
- [x] Run `npx vitest run src/data`. Expected: FAIL, listing the 13 placeholders.

### Task 2: Rewrite the copy

**Files:** Modify `src/data/birthday-content.js`

- [x] Chapter 2: `message` (3 short paragraphs), `signature`, `image.alt`.
- [x] Chapter 3: 6 × `caption`, `alt`, English `date`.
- [x] Chapter 4: 13 × `title`, `description`, `image.alt` where present, English `date`.
- [x] Chapter 5: 6 × `message`, each opening with a short title sentence (the schema has no title field).
- [x] Chapter 6: `paragraphs`, under 1,900 characters in total.
- [x] Chapter 7: `quote`, `signature` (its absence leaves a lone dash on screen), `image.alt`.
- [x] Update the two file comments that tell the owner to replace brackets.
- [x] Run `npx vitest run src/data`. Expected: PASS.

### Task 3: Verify and review

- [x] Compare against `git show HEAD:src/data/birthday-content.js`: ids, image paths, order, counts and `isPlaceholder` identical.
- [x] Search the whole of `src/` and `index.html` for leftover Indonesian.
- [x] Full unit suite, production build, E2E in Edge at phone and desktop size.
- [x] Look at the screenshots of all seven chapters.
- [x] Update the README lines that still describe the content as placeholders.
- [x] One independent review; fix what it finds; run the checks again.
