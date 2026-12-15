# DESIGN-ADDENDUM.md — TALOS (extends DESIGN.md)

> **Precedence:** where this file conflicts with `DESIGN.md`, this file wins. Everything not mentioned here follows `DESIGN.md`.
> This file is read together with `DESIGN.md` and the rules in `.github/copilot-instructions.md` before any UI or data work.

---

## 0. Amended scope rule

`DESIGN.md` §0 rule 3 ("implement only what was asked… no search, no extra pages") is **replaced** for this project by:

> Build only what the current phase prompt asks for, using the components, pages, data sources and states defined in this addendum. Do not add features, libraries, pages or animations that neither the phase prompt nor this addendum defines.

Search, analytics, accounts, comments and newsletters stay **out of scope**.

---

## 1. Project: TALOS

**Talos** is a **fictional** independent tech journal and studio. It is a portfolio demo and must say so in the footer: `TALOS IS A FICTIONAL COMPANY — DEMO PROJECT`.

**What the site does:** publishes a continuously refreshing feed of technology news and analysis across six desks, plus a studio/about presence. Content comes from free public sources (§4), refreshed on a schedule, not by hand.

**Desks (categories)** — slug · label · primary content
| Slug | Label | Content |
|---|---|---|
| `ai` | AI | Models, tools, research, policy |
| `web` | WEB | Frontend, frameworks, design engineering, browsers |
| `apps` | APPS | Mobile/desktop dev, platforms, tooling |
| `jobs` | JOBS | Tech job market: listings, skills, remote ratio (§9) |
| `audio` | AUDIO | Headphones, IEMs, DACs, music tech |
| `gaming` | GAMING | GPUs, monitors, mice, keyboards, handhelds, releases |

**Concept remap (THEN → NOW):** the poster's nostalgia becomes **tech evolution**. THEN = the legacy way (dial-up, jQuery, CRTs, wired mice, MP3 players); NOW = the current way. Keep the structure of every archetype; swap the copy.

Example voice lines (use as tone reference, write original variants):
- `IS THE FUTURE ALREADY SHIPPED?`
- `WHAT CHANGED SINCE 2008. WHAT DID NOT.`
- `THE BEST TIME TO BUILD IS NOW.` (blue-panel justified statement)
- `STUCK IN LEGACY CODE.` (serif closing line)

**Brand:** wordmark `TALOS`; the `<ConcentricIcon>` stays as the logo mark. Pixel numeral inside the mark is `26` (current year, replaces `14`).

**Footer credit (required):** `MADE BY HADES.DEV` and `INSPIRED BY THE "NOSTALGIA" POSTER BY ECHO` in `.t-micro`. Do not reuse the poster's circular credit text, the word NOSTALGIA as a brand, or the poster image itself. The reference image stays in `design/` for development only and must not be shipped in `public/`.

---

## 2. Amendments / fixes to DESIGN.md

1. **Define `--noise`.** In `:root`, `--noise` must hold the same SVG data-URI used by `.grain` (DESIGN.md §6.1). §6.2 references it.
2. **Grain layer size:** use `inset: -50%` (not `-100%`) and a 6-step keyframe. Same look, one-third of the GPU cost.
3. **TransitionProvider grid:** recompute `cols/size/count` on resize (debounced 200 ms) and only while no transition is running; store in state, not `useMemo([])`.
4. **Intro/outro on lists:** feed grids, carousels and galleries use `ScrollTrigger.batch` per grid (not one trigger per card). Intro plays on `onEnter`/`onEnterBack`. Outro on `onLeave`/`onLeaveBack` is a cheap **opacity-only 0.25 s** reset so the intro replays when the reader scrolls back. Full clip/transform outros are reserved for hero and primary sections. Cap staggered items to 24 at once; beyond that, reveal the rest without stagger.
5. **Allowed extra ease:** none. `E.step` and the listed eases stay the only ones. Skeleton pulses use `steps(4)`.
6. **Allowed extra idle animation (§10.5):** skeleton pulse (§5) and the live-ticker marquee (§6.7). Both pause off-screen and under reduced motion.
7. **Status language without red/green:** see §7.
8. **Photo fallback:** every `<Photo>` has a deterministic placeholder `https://picsum.photos/seed/<seed>/<w>/<h>` used when `src` is missing or fails to load; `onError` swaps once. All still pass through the §6.2 grayscale treatment.
9. **Z-index scale addition:** lightbox/reader overlay 60 (above nav 50, below grain 90).

---

10. **Reference strings are not content.** DESIGN.md contains poster copy ("NOSTALGIA", "NOS / TAL / GIA", "STUCK IN THE PAST", "14", "1997 / 2025", "made by echo"). These are layout examples only. Never ship them; use the Talos copy defined here.

---

## 3. Routes & pages

| Route | Page | Opener | Notes |
|---|---|---|---|
| `/` | Home | Hero Poster (archetype B) | Sequence in §8 |
| `/journal` | Journal index | Poster-style opener (small) | All desks, filter tags, load-more |
| `/journal/:id` | Reader | Reader opener | `:id` = `<source>-<sourceId>` |
| `/desk/:slug` | Desk page | Poster-style opener per desk | `jobs` uses the Jobs template (§9) |
| `/about` | About / Studio | Poster-style opener | Fictional company data (§10) |
| `*` | 404 | Poster-style opener | Copy: `PAGE NOT FOUND. THEN → NOW → NOWHERE.` |

All internal links use `<TransitionLink>`. Nav links: `+ JOURNAL ***  + AI ***  + WEB ***  + APPS ***  + JOBS ***  + AUDIO ***  + GAMING ***  + ABOUT` (desks collapse into one `+ DESKS` group on `lg`, see §6.1).

---

## 4. Data layer (no API keys, no backend)

### 4.1 Principle
The browser **never calls third-party APIs directly**. A Node script (`scripts/fetch-feeds.mjs`) pulls free, keyless sources on a schedule, normalizes them and writes static JSON to `public/data/`. The site reads only that JSON. This avoids CORS problems, rate limits and broken pages, and the content still refreshes without you opening the project.

### 4.2 Sources (keyless; the script tests each URL and drops any that fail)
| Desk | Source type | Candidates |
|---|---|---|
| ai, web, apps | Dev.to API (`/api/articles?tag=…`, body via `/api/articles/{id}`) | tags: `ai`, `machinelearning`, `webdev`, `javascript`, `react`, `mobile`, `programming` |
| ai, web, apps | Hacker News via Algolia search API (`hn.algolia.com/api/v1/search?query=…&tags=story`) | queries per desk |
| jobs | Remotive API (`remotive.com/api/remote-jobs?category=software-dev`) and Arbeitnow (`arbeitnow.com/api/job-board-api`) | both, merged and de-duplicated |
| audio, gaming | RSS/Atom feeds parsed with `fast-xml-parser` | pick ≥ 3 reputable hardware/audio/gaming feeds; verify each at build time |

Each desk must end up with at least 12 items. If a source fails, keep the previous file's items for that source and mark `stale: true` in `meta.json`. Never overwrite a good file with an empty one.

### 4.3 Rights & attribution
Store only: title, excerpt (≤ 280 chars, plain text), canonical URL, image URL, author, source name, date, tags. **Full body is stored only for Dev.to articles** (authors publish them publicly) and always shows author, source and the canonical link. Every other item opens the Reader with excerpt + attribution + a prominent `READ ORIGINAL` button.

### 4.4 Output files
```
public/data/
  meta.json        { generatedAt, sources: [{ name, ok, count }], stale: boolean }
  all.json         lightweight index of every article (no body), newest first
  ai.json web.json apps.json audio.json gaming.json     article arrays per desk
  jobs.json        { listings: [...], stats: {...}, sampleSize, sources }
  bodies/<id>.json { id, markdown }   (Dev.to only)
```
**Data edge cases (the UI must handle all of them):** `excerpt` can be `""` (Hacker News items have none); `image` can be `null`; `readingMinutes` can be `null` (hide the row, never invent a number); `sourceId` for RSS items is the first 10 hex chars of the SHA-1 of the canonical URL, so ids are URL-safe and stable.
**Article shape:** `{ id, source, sourceId, desk, title, excerpt, url, image, author, publishedAt, tags[], readingMinutes, hasBody }`
**Job shape:** `{ id, title, company, location, remote, tags[], salary|null, publishedAt, url, source }`
**Job stats** are computed from the fetched sample: counts by top tags, remote ratio, listings per week. Always label them `SAMPLE OF N LISTINGS FROM <SOURCES>`. Never present them as market-wide statistics. Fetch jobs at most every 6 hours, credit the sources with links on the Jobs desk (`LISTINGS VIA REMOTIVE AND ARBEITNOW`), and re-check each source's current terms before launch.

A committed **seed set** of the same JSON (generated by the script on first run) must exist so the site works before the first scheduled refresh.

### 4.5 Refresh
GitHub Actions workflow `refresh-feeds.yml`: runs every 6 hours and on manual dispatch, runs the script, commits changed `public/data/**`, and pushes (with `permissions: contents: write`). Static hosts that auto-deploy on push redeploy automatically. Note: GitHub may pause scheduled workflows in inactive repos; re-enable from the Actions tab if that happens.

### 4.6 Client hooks (`src/lib/data.js`)
- `useFeed(key)` → `{ status: 'loading' | 'ready' | 'empty' | 'error', data, meta, retry }`. Fetches `${import.meta.env.BASE_URL}data/${key}.json`, caches in a module-level `Map`, aborts on unmount.
- `useArticle(id)` → article from `all.json` + optional body from `bodies/<id>.json`.
- `useJobs()` → jobs file.
- Minimum skeleton display 400 ms to prevent flash. `ScrollTrigger.refresh()` after every `ready` transition.

---

## 5. Loading, error & empty states ("the bones")

### 5.1 Skeletons
- Component `<Skeleton variant="…">` mirrors the **exact final layout** (same aspect ratio, same paddings), so there is no layout shift.
- Surface colors: on black → `ray` blocks over `ray-2` hairlines; on lilac cards → `grain-3` blocks; on blue → `blue-600` blocks.
- Shapes: rectangles only, `radius 0`. Text lines are 8 px bars of varying width (`90 / 100 / 60 %`). Photo areas show a dim checker (`.bg-check-seam` at 30 % opacity).
- Animation: **stepped pulse** — opacity `1 ↔ .55`, `steps(4)`, 1.2 s, staggered per block 0.06 s. Pauses off-screen; static under reduced motion.
- Variants: `card-spec`, `card-photo`, `card-black`, `row`, `reader`, `chart`, `carousel`, `gallery`, `hero-stat`.
- Swap to content: clip-wipe the skeleton out while content intro plays (existing container rule §10.3).
- Skeleton wrappers carry `aria-busy="true"` and a visually hidden `LOADING` text.

### 5.2 Error state `<ErrorState>`
Black block with `<RegMark>` row, `.t-display-md` `SIGNAL LOST`, `.t-micro` line `*** COULD NOT LOAD <SECTION> ***`, a `<Button variant="outline">RETRY</Button>` bound to `retry`. If stale cached data exists, show it with the `<StaleBadge>` instead of the error block.

### 5.3 Empty state `<EmptyState>`
`.t-display-md` `NOTHING HERE YET`, `<Star4>` pulse, `.t-micro` hint, optional `<Button variant="link">` to clear filters.

### 5.4 `<StaleBadge>`
`.t-micro` tag: `LAST SYNC 2026-12-11 06:00 UTC` (from `meta.generatedAt`). If `meta.stale`, prefix with `*** STALE ***`. Never red.

---

## 6. New components (built from existing motifs; no new visual styles)

### 6.1 Navigation additions
Desktop: desk links grouped; on hover/focus of `+ DESKS` a black panel (§8.2 black-card look, hairline, `bg-check-seam` edge strip) lists six desks with `.t-statement` labels and pixel counters (item counts). Keyboard accessible, `Esc` closes. Mobile overlay lists the six desks as `.t-display-md` items.

### 6.2 `<ArticleCard>` (maps to the four §8.2 card types — no fifth type)
**Variant selection:** index 0 of a list = Featured (Black card). An item with a real `image` = Photo card. An item without one = Spec card (text-only; picsum fallbacks are for detail views and galleries, not for faking photo cards). Blue card = jobs highlight or promo only.
- **Featured** → Black card: sunburst, rotated labels (desk · date), vertical ArrowLine.
- **Standard with image** → Photo card (§6.2 photo, one ScopeRing, title as `.t-statement`).
- **Standard text-only** → Spec card: title `.t-card-title`, `<dl>` rows `SOURCE`, `DATE`, `READ`, `DESK`.
- **Promo / jobs highlight** → Blue card.
Whole card is one link to `/journal/:id` (single `<a>`, no nested links). Hover/focus/active per §8.2.

### 6.3 `<Carousel>`
Native `scroll-snap-x` track (no autoplay). Prev/next ring buttons (64 px, DESIGN.md §8.1), pixel counter `03 / 08`, keyboard arrows, `role="region"` + `aria-roledescription="carousel"`, slides `aria-label="n of N"`. The track has `data-lenis-prevent`. Slides intro with the container clip-wipe on first view only; subsequent slide changes use `x` + opacity steps. Mobile: swipe via native scroll.

### 6.4 `<Gallery>` + `<Lightbox>`
Gallery: uneven grid of `.photo` tiles (1:1, 2:3, 16:9) with 8–16 px overlaps and one `<Star4>` or `<RegMark>` accent. Click opens `<Lightbox>`: full-screen black overlay (z 60), checker-tile open/close (reuse tile logic at small scale, ≤ 100 tiles), arrows + `Esc`, focus trap, `lenis.stop()` while open, caption in `.t-micro`, counter in `.t-numeral`. Used for the hardware galleries on `audio` and `gaming` desks and Home.

### 6.5 `<Reader>` (article page body)
- Layout ≥ lg: left sticky column (desk tag, date, source, reading time, `<ArrowLine>` vertical used as a **reading-progress line** that fills with scroll, stepped), right column `.t-body` max `56ch`.
- Title `.t-display-md` (SplitText lines), excerpt as `.t-statement`.
- Markdown rendered with `marked` then sanitized with `DOMPurify`. Mapping: `h2/h3` → `.t-display-md`/`.t-statement`; `p` → `.t-body`; `a` → lilac with strike-through-line hover and an external-link tick; `img` → `.photo`; `pre/code` → mono on `ray` background with 1 px hairline and horizontal scroll (`data-lenis-prevent`); `blockquote` → `.t-serif` smaller size with a 3 px blue left rule; lists → `<RegMark>`-style `+` bullets.
- Non-body items: excerpt + attribution block (Spec card style) + `READ ORIGINAL` button (`blue` variant, `target="_blank" rel="noopener noreferrer"`).
- End: author/source block, `<DitherBar>`, three related Spec cards (same desk).
- Opens from a card with the standard page transition (no modal), so deep links work.

### 6.6 `<DataChart>` (Jobs desk)
SVG, no chart library. Variants `bar` (horizontal, for top skills) and `line`/`step` (listings per week). Rules: axes are hairlines (lilac-dim 0.2); series 1 = blue-500, series 2 = lilac, series 3 = diagonal hatch pattern in lilac; labels `.t-micro`; values in `.t-numeral`. Intro: bars `scaleX 0 → 1` stepped stagger, lines stroke-draw. A visually-hidden `<table>` carries the same data for screen readers.

### 6.7 `<Ticker>` (live strip)
Single-line marquee under the nav on Home and Journal: latest 8 headlines separated by `***`, `.t-micro`, `steps()`-based horizontal movement, pauses on hover/focus and off-screen, static (scrollable list) under reduced motion. Each headline is a `<TransitionLink>`.

### 6.8 Filter tags
Journal index filter = `<Tag>` row (§8.6) for desks + `ALL`. Selected state per §8.6. Filtering animates with the batch rule (§2.4). Tags are `<button aria-pressed>`.

### 6.9 Load more
`<Button variant="outline">LOAD MORE</Button>` + `.t-micro` `SHOWING 12 / 84`. Appends 12 items; new items intro; focus moves to the first new item.

### 6.10 `<Photo>`
Wraps §6.2 treatment, explicit `width/height`, `loading="lazy"` below fold, fallback per §2.8, clip-wipe + `scale 1.15 → 1` intro.

---

## 7. Status & feedback language
No red/green. Use: `***` + uppercase message for errors/warnings, blinking `<RegMark>` + `LIVE` for fresh data (meta not stale), `<StaleBadge>` for stale. Buttons show a stepped fill while loading and `aria-busy`.

---

## 8. Home sequence (archetypes + primary intro, rotating so none repeat consecutively)

| # | Section | Archetype | Primary intro |
|---|---|---|---|
| 1 | Preloader | A | ring draw + counter |
| 2 | Hero Poster (TALOS stack, rings with `IS THE FUTURE ALREADY SHIPPED?`, ticker under nav, spec card showing latest sync + article count) | B | E Slice glitch |
| 3 | Pinned Question (3 beats: AI · WEB · APPS as rings) | C | C Ring expand |
| 4 | Latest Journal (Carousel of 8 featured articles, section header 04/09) | new (Carousel) | H Mask-up lines |
| 5 | Then → Now Timeline (tech eras 2008 → 2026, horizontal pinned on lg) | D | F Pixel counter |
| 6 | Blue Takeover (jobs stat: `N REMOTE LISTINGS THIS WEEK` from sample, justified statement, lens-stars) | E | G Line draw |
| 7 | Six Desks (grid of six desk entries as Black/Spec/Blue cards with live item counts) | F | B Stripe wipe |
| 8 | Hardware Gallery (audio + gaming gear photos) | new (Gallery) | A Checker dissolve |
| 9 | Latest Feed (batch grid of 9 cards, load-more links to /journal) | F | D Sunburst spin-in |
| 10 | Footer / Outro | G | H Mask-up lines |

Section headers follow §8.5 with numbering `NN / 10`.

---

## 9. Jobs desk template (`/desk/jobs`)
Opener → stat strip (3 `hero-stat` blocks: sample size, remote %, most-listed skill) → `<DataChart variant="bar">` top skills → `<DataChart variant="line">` listings per week → filter tags (REMOTE, region, skill) → job rows (`row` layout: title `.t-statement`, company, tags, date, `APPLY ↗` link out) with load-more → disclaimer line `SAMPLE OF N LISTINGS FROM <SOURCES>. NOT MARKET-WIDE DATA.` Job rows open the external listing in a new tab (they are not Reader pages).

## 10. About / Studio (fictional data)
Source file `src/data/talos.js` (hand-written, plausible but invented): founded 2019 in a fictional city; 6 team members (name, role, short bio ≤ 25 words); 4 values (≤ 14 words each); 5 timeline eras for §8 #5 (year, title, text ≤ 30 words); numbers (articles published, readers, desks) written as irregular, believable figures; contact line with a non-functional-but-plausible `hello@talos.example` (use the reserved `.example` domain). Team photos use the §6.2 treatment on picsum seeds.

## 11. Image strategy
Placeholders: `https://picsum.photos/seed/<slug>/<w>/<h>` with stable seeds (e.g. `talos-gear-03`). Feed thumbnails use the article's `image`; fall back per §2.8. Gallery hardware images use picsum seeds named by product type (the images will not literally show the product; captions state the product category, not a specific brand claim).

## 12. Additional checklist items (append to DESIGN.md §18)
- [ ] Every async view has skeleton, error, empty and ready states, with no layout shift.
- [ ] No component fetches directly; all data goes through `src/lib/data.js`.
- [ ] Feed grids use `ScrollTrigger.batch`; ≤ 24 staggered items.
- [ ] Reader sanitizes HTML (DOMPurify) and external links use `rel="noopener noreferrer"`.
- [ ] Footer contains the fictional disclaimer and the Hades.dev / Echo credit.
- [ ] `.github/copilot-instructions.md` sections 2, 3 and 4 pass.
