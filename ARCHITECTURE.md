# Architecture

Talos is a fictional tech journal and studio demo. The design system and project rules live in `DESIGN.md`, `DESIGN-ADDENDUM.md`, and `.github/copilot-instructions.md`; read them before changing UI, motion, copy, or data.

## Folder Map

- `.github/workflows/` refreshes and commits static feed data.
- `public/data/` contains committed seed JSON and generated feed snapshots.
- `public/data/bodies/` contains public Dev.to article markdown payloads.
- `scripts/` collects, normalizes, and writes public feed data.
- `src/components/motifs/` contains the inline geometric SVG motif library and idle-motion hook.
- `src/components/motion/` contains scroll, route-transition, preloader, and heading motion.
- `src/components/ui/` contains reusable cards, controls, reader, gallery, chart, and navigation UI.
- `src/data/` contains fictional company, team, values, and timeline data.
- `src/lib/` contains feed hooks, motion tokens/helpers, and Reader sanitization/rendering.
- `src/pages/` contains route-level page templates.
- `src/sections/` contains the Home page's editorial sections.
- `src/styles/` contains the Tailwind entry, tokens, responsive styles, and component CSS.

## Component Inventory

- `motifs/ArrowLine` draws labeled direction and progress lines.
- `motifs/Asterisks` renders the three-star punctuation mark.
- `motifs/Barcode` renders the vertical bar-code motif.
- `motifs/CheckerIcon` renders the X-checker card mark.
- `motifs/ConcentricIcon` renders the Talos ring logo.
- `motifs/DitherBar` renders the stepped dither strip.
- `motifs/ExitSign` renders the directional exit mark.
- `motifs/Grain` renders the single global grain layer.
- `motifs/LensStar` renders the horizontal pinched star.
- `motifs/RegMark` renders a registration cross.
- `motifs/Sawtooth` renders the serrated frame edge.
- `motifs/ScopeRing` renders the technical ring and its labels.
- `motifs/Star4` renders the concave four-point star.
- `motifs/Sunburst` renders radial rays and optional idle rotation.
- `motifs/TickRow` renders technical edge ticks.
- `motifs/useIdleMotion` pauses scoped idle animation off-screen.
- `motion/Preloader` controls the first-visit intro and reduced-motion fallback.
- `motion/ScatterStatement` composes accessible words inside ring layouts.
- `motion/SmoothScroll` binds Lenis to the GSAP ticker and uses native reduced-motion scrolling.
- `motion/SplitHeading` composes accessible animated headings.
- `motion/TransitionContext` provides the route-transition context.
- `motion/TransitionProvider` owns checker-tile routing and exports `TransitionLink`.
- `motion/TransitionLink` intercepts eligible same-origin navigation.
- `motion/runtime` holds the shared Lenis instance.
- `lib/heroPhoto` performs and cancels the hero image pixel-resolve.
- `sections/useHeroMotion` owns scoped hero intro, replay, and parallax motion.
- `ui/HeroSpec` renders the hero's live sync states.
- `ui/StackedTitle` renders the Talos stacked display word.
- `ui/MobileTileReveal` handles the mobile menu's resize-aware tile reveal.
- `ui/ArticleCard` maps feed items to the four card families.
- `ui/BlackCard` renders a black editorial feature card.
- `ui/BlueCard` renders the striped blue feature card.
- `ui/Button` renders shared button and link variants.
- `ui/CardSurface` provides the shared interactive card surface.
- `ui/Carousel` provides native scroll-snap slides and keyboard controls.
- `ui/DataChart` renders accessible SVG job charts.
- `ui/EmptyState` renders the no-results state.
- `ui/ErrorState` renders retryable loading failures.
- `ui/Footer` owns legal credits, closing copy, and back-to-top control.
- `ui/Gallery` renders the hardware image grid.
- `ui/Lightbox` provides the focus-trapped image dialog.
- `ui/Nav` provides desktop desk navigation and the trapped mobile menu.
- `ui/Photo` applies image treatment, dimensions, lazy loading, and fallback.
- `ui/PhotoCard` renders a photo-based editorial card.
- `ui/ReaderBody` renders sanitized article content and related stories.
- `ui/SectionHeader` renders numbered editorial section headings.
- `ui/Skeleton` renders async placeholders and their reduced-motion state.
- `ui/SpecCard` renders a lilac data card.
- `ui/StaleBadge` reports feed freshness.
- `ui/Tag` renders accessible pressed-state filters.
- `ui/Ticker` renders the latest-headline strip.
- `ui/useCardReveal` handles standalone card reveals.
- `sections/BlueTakeover` renders the jobs sample statement.
- `sections/Desks` renders the six desk links and item counts.
- `sections/HardwareGallery` composes the Home hardware gallery.
- `sections/Hero` renders the Talos poster opener.
- `sections/LatestFeed` renders the nine-item feed grid.
- `sections/LatestJournal` renders the featured-story carousel.
- `sections/PinnedQuestion` renders the three desk beats.
- `sections/Timeline` renders the tech-era sequence.
- `pages/About` renders fictional studio information.
- `pages/ArticleDesk` renders filterable article desks and their optional media.
- `pages/Desk` validates the desk slug and dispatches to its template.
- `pages/DeskOpener` renders the shared desk poster opener.
- `pages/JobsDesk` renders the sample-labeled jobs data and filters.
- `pages/deskData` contains desk copy and stable gallery item data.
- `pages/Home` composes the editorial Home route.
- `pages/Journal` renders the filterable feed index.
- `pages/NotFound` renders the 404 experience.
- `pages/Reader` renders an article detail route.

## Motion Conventions

- Keep the project JavaScript/JSX; do not introduce TypeScript.
- Put GSAP work in `useGSAP` with a scoped ref and `gsap.matchMedia()`; return cleanup for custom listeners and triggers.
- Use only tokens from `src/lib/motion.js` and the CSS theme. Animate transform, opacity, clip-path, and SVG stroke-dashoffset only.
- Reveals replay on enter and enter-back and reset on leave and leave-back. Never use `once: true`.
- Use `batchReveal` for feed/card lists; it caps stagger batches at 24 and uses an opacity-only 0.25-second outro.
- Reduced motion keeps content visible, uses native scroll, disables pins and idle animation, and uses crossfade-only route transitions.
- Lenis is driven by `gsap.ticker`; do not add another animation-frame loop or a second smooth-scroll library.
- Pause idle motion off-screen. Grain and skeletons are static under reduced motion.
- Keep internal navigation on `TransitionLink`; preserve keyboard focus and the route heading handoff.

## Data Flow

`scripts/fetch-feeds.mjs` -> `public/data/*.json` and `public/data/bodies/*.json` -> hooks in `src/lib/data.js` -> page and section views.

The browser fetches only same-origin static JSON. Keep the existing article, job, and metadata shapes stable. Article bodies are Dev.to-only and pass through DOMPurify before display. Jobs figures must remain labeled as a sample and credit their source feeds.

## Adding Content

- **Section:** choose an archetype and intro from the design docs, create one file under `src/sections/`, use existing motifs/UI, add `data-section` and accessible labels, then wire scoped reversible motion.
- **Page:** create a default-exported component under `src/pages/`, add a lazy route in `src/App.jsx`, provide one `h1` and async states, and use `TransitionLink` for internal links.
- **Desk:** add its slug and content mapping in `src/pages/Desk.jsx`, add its static JSON and feed-source mapping in `scripts/fetch-feeds.mjs`, then update the nav/data expectations and verify filters, empty states, and attribution.
- **Data source:** add a keyless fetcher and normalization in `scripts/fetch-feeds.mjs`; retain prior good data on failure, write the existing schema, update seed JSON as needed, and keep client access inside `src/lib/data.js` hooks.

## Do Not Change Without Asking

- Dev and preview port `5150` and `strictPort`.
- The Tailwind theme, CSS tokens, typography, palette, and zero-radius system.
- Motion token values, helper contracts, and the Lenis/GSAP ticker relationship.
- The static JSON schema, feed refresh schedule, and sample-size/source attribution rules.
- Footer legal text and credits: fictional demo, HADES.DEV, and Echo poster inspiration.
- Vite base-path behavior and `BrowserRouter` basename.
- Never place the poster/reference image in `public/` or the production build.
