# Copilot instructions — TALOS

Project: **Talos**, a fictional tech journal + studio site (portfolio demo). Stack: React (JavaScript + JSX), Vite, React Router, Tailwind CSS v4, GSAP (+ ScrollTrigger, SplitText, @gsap/react), Lenis. Dev environment: Linux, Node 20+, npm.
This file is loaded automatically on every request. Its rules are hard rules.

## Source-of-truth files (read before any UI work)
1. `DESIGN.md`: visual + motion system (the "Nostalgia" poster translated).
2. `DESIGN-ADDENDUM.md`: extends and **overrides** DESIGN.md for the Talos tech-journal build. Wins on conflict.

## 1. Working rules
- Dev server is always `http://localhost:5150` (`strictPort`). Never change the port.
- One prompt = one phase. Build exactly what the phase asks, completely, then stop. No extra pages, libraries, features or animations beyond the phase.
- Never hardcode colors, fonts, durations or easings. Use Tailwind theme tokens, CSS variables and `src/lib/motion.js`.
- Every animation lives in `useGSAP` with a `scope`, inside `gsap.matchMedia()`. Content must be visible by default; hide only from motion code.
- Every reveal handles enter, enterBack, leave, leaveBack. Never `once: true`.
- JavaScript only (no TypeScript). Function components; named exports for non-page components, default export for pages/sections.
- After each phase: `npm run lint` and `npm run build` must pass. Report what you built, assumptions made (one line each), dependencies added (one-line justification each), and anything unfinished.
- If something is undefined in the docs, derive it from the closest defined item and state the assumption in one line. Do not invent new visual styles.
- Before finishing a phase, walk section 4 (the 20 tips) once and fix violations. List any you deliberately bent and why.

## 2. Code quality
- No dead code, commented-out code, unused imports, unused files, or leftover Vite template assets.
- No `console.log` in committed code. No `TODO` without an issue reference.
- No magic numbers in components: tokens come from `lib/motion.js` or the theme.
- One component = one job. Split at about 150 lines unless it is a pure data file.
- No duplicated markup: three similar blocks means a component.
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`, `button`, `a`, `dl`, `figure`. No `div` soup.
- No `onClick` on non-interactive elements. Links navigate, buttons act.
- Never fetch inside components directly; go through the hooks in `src/lib/data.js`.
- Every async view has loading, error, empty and ready states.
- Every file passes lint, formats with Prettier, and builds.

## 3. Copy quality
- No lorem ipsum. No "Welcome to", "Unlock", "Elevate", "Seamless", "Revolutionize", "Cutting-edge", "Next-level", "Game-changer".
- Copy is specific and short: concrete nouns, numbers, names. Statements at most 14 words. Body paragraphs at most 45 words.
- No fake testimonials with stock faces. Fictional data is allowed (Talos is fictional) but must look real: irregular numbers, plausible names, plausible dates.
- No filler sections. Every section answers a question a reader would have.
- No generic centered "hero + three cards + CTA" layouts. Every section uses an archetype from DESIGN.md or the addendum.

## 4. Design quality: "20 Ways to Unslop AI Designs"
Each tip is translated into a concrete Talos rule. Where a tip conflicts with DESIGN.md, the **Talos rule** column wins.

| # | Tip | Talos rule |
|---|---|---|
| 1 | Delete filler badges | No "NEW", "BETA", "AI-POWERED" or pill badges unless they carry real data (a date, a count, a status from `meta.json`). `<Tag>` is used only for filters and real categories. |
| 2 | Drop redundant labels | If a heading already says it, no eyebrow label repeats it. Spec-card rows (`SOURCE`, `DATE`) appear only when the value differs per item. No "Section 03" next to a heading that is already numbered. |
| 3 | Unitalicize random words | Italics exist only in the defined styles: `.t-serif`, `.t-card-title` and Reader blockquotes. Never italicize individual words inside headings or body copy for emphasis. |
| 4 | Mono only where needed | Mono is used only through `.t-micro` (labels, timestamps, coordinates, data) and code blocks. Never on buttons, headings, body copy or as a decorative "techy" font. |
| 5 | Use a design system | `DESIGN.md` plus the addendum is the system. No one-off colors, sizes, radii, shadows or easings. If a value is not a token, it does not ship. |
| 6 | Show the actual product | Show real content: real feed items, real counts, real sync time, the real Reader and charts. Never abstract mock screens, fake dashboards or decorative UI fragments. |
| 7 | Enlarge the main feature | Each section has one dominant element at roughly 2 to 3 times the size of the rest (the title stack, the featured article, the key number). Everything else is clearly secondary. |
| 8 | Group with spacing | Related items are grouped by gap, not by boxes or borders. Use the spacing scale only. No bordered container around anything that spacing already groups. |
| 9 | Make headlines specific | Headlines state a concrete claim, number or name, for example "412 remote listings this week", not "Explore the future of tech". Ban list: Explore, Discover, Unlock, Elevate, Seamless, Future of, Next-level. |
| 10 | Emphasize the CTA | One primary action per view, using the blue `<Button>`. Secondary actions are outline or link variants. Never two competing filled buttons in the same viewport. |
| 11 | Add an accent colour | The accent is `blue-500` and nothing else. It is reserved for the primary action, active states and one key graphic per section. Do not spread it across every element. |
| 12 | Keep icons consistent | Only the motif library icons. Same stroke width, square caps, miter joins, 1 px hairline family. No icon-font, emoji or mixed icon sets. |
| 13 | Remove embellishments | Each section may use at most two motifs from the library. If removing a motif does not hurt comprehension and it is not part of the archetype recipe in DESIGN.md, remove it. |
| 14 | Inner radius = outer radius minus padding | Talos has radius 0, so this applies only to circles: a ring inside a ring uses `outer radius minus gap`, so the spacing between concentric shapes stays visually constant. No rounded rectangles are introduced. |
| 15 | Improve text contrast | Enforce the contrast table in DESIGN.md §3: small text is never black on blue or lilac on blue. Body text on photos always sits on a solid or dithered black plate. |
| 16 | Wrap headlines properly | All headings use `text-wrap: balance`, paragraphs use `text-wrap: pretty`. No single-word last lines, no orphaned numerals, hand-tune `max-width` in `ch`. |
| 17 | Align by eye, not pixels | Optical alignment wins: nudge ring-based numerals, arrows and play-style glyphs so they look centered. Large display type gets negative side-bearing compensation so its left edge visually aligns with body text. |
| 18 | Use tabular nums | Every changing or comparable number (counters, dates, prices, stats, chart labels, pagination) uses `font-variant-numeric: tabular-nums` through the `.t-numeral` and `.tnum` classes. |
| 19 | Add loading states | Covered by the addendum §5: every async view has skeleton, error, empty and ready states with no layout shift. |
| 20 | Animate useful feedback | Motion must confirm something: a press, a filter change, new items loaded, copied link, a sync status change. No animation that only decorates, except the idle motifs listed in DESIGN.md §10.5. Feedback is stepped, under 400 ms, and respects reduced motion. |

**Review rule:** before finishing any phase, walk the 20 items once against the new work and fix violations. List any you deliberately bent and why.
