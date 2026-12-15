# DESIGN.md — "NOSTALGIA" Design System

> **Source of truth for ALL UI work in this repository.**
> Visual reference: `design/reference.jpg` (the "Nostalgia" poster, 1365 × 2048 px). This file is the written specification of that poster, translated into a fully animated, fully responsive React website.
> Stack: React · Vite · React Router · Tailwind CSS v4 · Lenis · GSAP (+ ScrollTrigger, SplitText, `@gsap/react`).

---

## 0. RULES FOR AI ASSISTANTS (READ FIRST, EVERY TIME)

1. **Read this entire file before creating or editing any UI.** Open `design/reference.jpg` too when it is attached or available.
2. **Use only what is defined here**: colors, fonts, sizes, patterns, motifs, components, motion tokens. If something is not defined, derive it from the closest defined item and state the assumption in one line.
3. **Implement only what was asked.** Do NOT add extra features, pages, sections, components, libraries, animations, toggles, search, analytics or "nice-to-haves". One request = exactly that deliverable.
4. **Never hardcode** hex values, px sizes, fonts, durations or easings. Use the CSS variables / Tailwind theme tokens / `lib/motion.js` constants in this file.
5. **Every new visual element must exist in the poster vocabulary** (§2, §6, §7). Do not invent new decorative styles.
6. **Every new element must animate** according to §10–§12 (intro on entering view in BOTH scroll directions, outro on leaving, hover/focus/active states).
7. **Every new element must be responsive** according to §13 and accessible according to §14.
8. Before finishing, run the **checklist in §18** and fix any failure.

---

## 1. CONCEPT & DESIGN PRINCIPLES

**Concept: "THEN → NOW".** The site is the poster turned into an interface: a technical HUD / scope aesthetic, analog film grain, glitch slicing and brutalist grid, split between two worlds — the **dark, noisy, grayscale past** (left) and the **electric-blue, striped present** (right).

**Principles (non-negotiable):**
- **Three colors only**: black, electric blue, pale lilac (plus grain greys inside photography).
- **Sharp geometry**: `border-radius: 0` everywhere except true circles (rings, discs).
- **Layered overlaps**: panels, cards and type overlap each other and cross seams. Nothing sits politely in a box.
- **Technical micro-marks everywhere**: `+` registration marks, `***`, tick marks, crosshairs, degree numbers, pixel numerals, barcode, checker squares.
- **Grain on everything**: a global film-grain layer plus local heavy grain on photography.
- **Uppercase, wide, bold statements**; one serif-italic voice for emotional lines.
- **Motion is mechanical, not bouncy**: wipes, stepped reveals, rotations, line draws, glitch jitters. No springs, no elastic, no bounce.
- **Story direction**: past → present. Left → right. Dark → blue.
- **No shadows, no gradients except the defined dither / stripe / checker patterns, no rounded corners, no pure white (#fff), no extra hues.**

---

## 2. POSTER ANATOMY (reference map)

Coordinates are measured on the 1365 × 2048 reference and given as % of poster width (x) / height (y). Use them to compose the **desktop hero** (≥ 1024 px). On smaller screens follow §13.

| # | Element | Position & size on poster | Notes |
|---|---|---|---|
| 1 | Outer black frame | 32 px inset all sides (≈ 2.3 % w) | Page background is black; content lives inside the frame. |
| 2 | Left field (photo) | x 2.3 → 66.5 %, y 1.6 → 98.4 % | Grayscale high-grain photo, pixel-mosaic blocks, black fade toward bottom. |
| 3 | Blue panel | x 67.8 → 97.7 %, y 1.6 → 98.4 % | Vertical stripes, 24 px period. Contains big checker band, sunburst discs, black stretched type, lens-stars, spec card. |
| 4 | Seam checker column | x 65.3 → 67.8 % (≈ 33 px wide). Two segments: y 1.6 → 6.1 % and y 50.3 → 59.6 % | Grey/black checker, 16 px cells. |
| 5 | Black card (vertical) | x 56 → 78.2 %, y 6.1 → 50 % | Overlaps the seam and extends over the blue panel. Contains sunburst rays, rotated labels, "THEN ↑ NOW" arrow, concentric-ring icon top-left. |
| 6 | Scope ring 1 | center (31.5 %, 25.4 %), Ø 35.2 % w, stroke 12 px | Blue ring + crosshair + side ticks + "14" + "180"/"270". Text inside: "WHAT EVERYTHING / IF WAS INDEED BETTER". |
| 7 | Scope ring 2 | center (31.5 %, 48.8 %), same size | Text inside: "IN GOOD / THE OLD DAYS?". |
| 8 | Scope ring 3 | center (31.5 %, 72 %), same size | Rings are stacked tangent (pitch ≈ 34.8 % w). Contains dark sunburst, 4-point star, small statement. |
| 9 | Two thin outline rings | centers (40.7 %, 57.6 %) and (53.6 %, 57.6 %), Ø 12.8 % w, stroke 3 px, lilac | Overlapping pair with "THEN ← NOW" arrow label. |
| 10 | Stacked "NOS / TAL / GIA" (lilac) | x 34 → 60 %, y 63.5 → 68.5 % | Stretched display type, sliced. |
| 11 | Stacked "NOS / TAL / GIA" (black) | x 71 → 94.3 %, y 46 → 50.5 % on blue panel | Partly covered by the black card (card sits above). |
| 12 | "STUCK IN THE PAST" | x 38.6 → 60 %, y 86.5 → 93.5 % | Serif italic, two lines, second line indented ≈ 12 %. |
| 13 | Concentric-ring icon tile | x 2.3 → 13.8 %, y 88 → 93.6 % | Blue square, lilac concentric rings, "14" center. |
| 14 | Spec card | x 70.7 → 93.2 %, y 84.7 → 92 % | Lilac card, italic blue "NOSTALGIA", pixel icons, RGB/CMYK rows. |
| 15 | Lens-star rows | x 71.5 → 94 %, y 51.8 → 56.6 % | Three rows of horizontal pinched stars, black, with "1997 … 2025" below. |
| 16 | Bottom dither strip | y 95.2 → 96.8 % | Pixel blocks fading black → lilac, continuing as lilac/blue checker teeth on the blue panel. |
| 17 | Blue baseline bar | y 97.6 → 98.4 % | Full inner width, solid blue. |
| 18 | Left serrated edge + blue vertical bar + barcode | x 2.3 → 10 % | Long thin wedge teeth (26 px pitch), 28 px blue bar with pixel-mosaic dissolve at top, barcode strip y 37.6 → 43 %. |
| 19 | Justified blue-panel statement | x 82.5 → 94 %, y 30.8 → 37.4 % | Black text on blue: "+ + + THE BEST TIME TO BE ALIVE IS ——— NOW WAS TEN YEARS AGO." Justified with wide gaps and a line through "IS —— NOW". |
| 20 | Exit-sign icons | (89.8 %, 9.1 %) top-right on blue; (4.8 %, 64.5 %) lower-left on photo | Running man + arrow box. |

---

## 3. COLOR TOKENS

> The blue is exact (printed on the poster: **RGB 15 103 245 / CMYK 84 60 0 0**). The lilac and the blue steps are eyedropper estimates — treat as final tokens.

| Token | Hex | Use |
|---|---|---|
| `--color-black` | `#000000` | Page background, black card, black type on blue |
| `--color-ink` | `#050507` | Small informational text on lilac surfaces |
| `--color-blue-500` | `#0F67F5` | **Brand blue.** Rings, panels, stripes, buttons, display type |
| `--color-blue-600` | `#0B5BDC` | Alternate stripe, alternate checker cell |
| `--color-blue-700` | `#0A4BB8` | Sunburst rays on blue, small informational blue text on lilac (5.4:1) |
| `--color-blue-400` | `#3A82F7` | Hover highlight on blue only |
| `--color-lilac` | `#DAD3F5` | **All "white" in the system.** Text on black/photo, cards, buttons, outline rings |
| `--color-lilac-dim` | `rgb(218 211 245 / 0.6)` | Secondary text, hairlines (use 0.2 for hairlines) |
| `--color-ray` | `#1A1A1F` | Sunburst rays on black |
| `--color-ray-2` | `#26262C` | Second ray layer / seam checker dark |
| `--grain-0` … `--grain-3` | `#0D0D12` `#3A3A45` `#8F8FA0` `#BDBDD0` | Cool greys used only inside photography, noise and seam checker |

**Surface → text pairing (strict):**

| Surface | Allowed text colors |
|---|---|
| Black / photo | lilac (primary), lilac-dim (secondary), blue-500 (large display, numerals, rings only) |
| Blue-500 panel | black (≥ 18.66 px bold / large), lilac (≥ 24 px) |
| Lilac card | ink (body & data), blue-500 (≥ 24 px titles), blue-700 (small labels) |

**Contrast facts (computed):** lilac on black ≈ 14.6 : 1 ✓ · black on blue-500 ≈ 4.3 : 1 (large/bold text only) · lilac on blue-500 ≈ 3.4 : 1 (≥ 24 px only) · blue-700 on lilac ≈ 5.4 : 1 ✓. Informational paragraphs must never sit on blue-500 at small sizes; place them on black or lilac. Small blue micro-marks that are purely decorative are allowed and must be `aria-hidden`.

**Selection:** `::selection { background: var(--color-blue-500); color: var(--color-lilac); }`
**Scrollbar:** 8 px wide, thumb `blue-500`, track `black`.

---

## 4. TYPOGRAPHY

### 4.1 Font families (Google Fonts — closest matches to the poster)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Instrument+Serif:ital@0;1&family=Pixelify+Sans:wght@400..700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
```

| Role | Token | Family | Settings |
|---|---|---|---|
| Grotesk (display + statements + UI) | `--font-grotesk` | Archivo (variable: `wdth` 62–125, `wght` 100–900) | Stretched display: `wght 900`, `font-stretch 125%`. Statements/UI: `wght 700–800`, `font-stretch 100–110%` |
| Serif italic voice | `--font-serif` | Instrument Serif Italic | Only for emotional/closing lines |
| Mono micro | `--font-mono` | Space Mono | 400/700, uppercase |
| Pixel numerals | `--font-pixel` | Pixelify Sans | 600–700, for "14", counters, years |

Fallbacks: grotesk → `"Helvetica Neue", Arial, sans-serif`; serif → `Georgia, serif`; mono → `ui-monospace, monospace`; pixel → `ui-monospace, monospace`.

### 4.2 Type styles (create exactly these classes in `index.css`)

| Class | Font | Size (fluid) | Weight / stretch | Line-height | Tracking | Case | Use |
|---|---|---|---|---|---|---|---|
| `.t-display-xl` | grotesk | `clamp(4.5rem, 16vw, 16rem)` | 900 / 125 % | 0.78 | -0.02em | UPPER | Hero NOS/TAL/GIA stack |
| `.t-display-lg` | grotesk | `clamp(3rem, 9vw, 9rem)` | 900 / 125 % | 0.82 | -0.02em | UPPER | Section titles |
| `.t-display-md` | grotesk | `clamp(2rem, 5vw, 4.5rem)` | 900 / 120 % | 0.9 | -0.01em | UPPER | Sub-titles, mobile menu items |
| `.t-statement` | grotesk | `clamp(0.95rem, 1.6vw, 1.5rem)` | 800 / 100 % | 1.7 | 0.02em | UPPER | Scattered question text, short claims (≤ 14 words) |
| `.t-body` | grotesk | `clamp(1rem, 1.1vw, 1.125rem)` | 500 / 100 % | 1.6 | 0 | Sentence case | Long reading text (≤ 45 words per paragraph, max-width 56ch) |
| `.t-serif` | serif italic | `clamp(2.5rem, 7vw, 7rem)` | 400 | 0.9 | -0.04em | UPPER | "STUCK IN THE PAST" style lines |
| `.t-card-title` | grotesk italic | `clamp(1.5rem, 2.6vw, 2.4rem)` | 800 / 125 % italic | 1 | -0.01em | UPPER | Spec-card titles |
| `.t-micro` | mono | `clamp(0.6875rem, 0.9vw, 0.75rem)` | 400–700 | 1.4 | 0.08em | UPPER | Labels, coordinates, years, RGB rows |
| `.t-numeral` | pixel | `clamp(1rem, 2vw, 2rem)` | 700 | 1 | 0 | — | "14", counters, degree numbers |

```css
.t-display-xl, .t-display-lg, .t-display-md { font-family: var(--font-grotesk); text-transform: uppercase; font-weight: 900; font-stretch: 125%; }
.t-statement { font-family: var(--font-grotesk); text-transform: uppercase; font-weight: 800; letter-spacing: .02em; line-height: 1.7; }
.t-justify { text-align: justify; text-align-last: justify; }        /* the wide-gap justified look of the blue-panel statement */
.t-serif { font-family: var(--font-serif); font-style: italic; text-transform: uppercase; letter-spacing: -.04em; line-height: .9; }
```

### 4.3 The stretched / sliced display type ("NOS / TAL / GIA")

- Break the word into **syllable lines** (e.g. NOS / TAL / GIA). Each line is `display:block; white-space:nowrap`, sized so the **widest line fills the container width**.
- Make the letters look wide and short: put the squash on an **inner span** (so GSAP can animate the outer wrapper without transform conflicts):

```css
.stack-line { display: block; line-height: .78; margin-block: -.04em; }
.squash { display: inline-block; transform: scaleY(.58); transform-origin: 50% 50%; }
```
- **Slice detail:** each line has a 3 px horizontal slit at 48 % height in the **background color**: `.stack-line::after { content:''; position:absolute; left:0; right:0; top:48%; height:3px; background: var(--slice, #000); }` (use `--slice: var(--color-blue-500)` when the type sits on blue).
- Lines overlap by ≈ 8 % of their height. On the blue panel the black version is partly hidden under the black card (card has higher z-index).
- Colors: lilac on black/photo; black on blue.

### 4.4 Scattered question layout (statement text inside rings)

The sentence *"WHAT EVERYTHING WAS IF INDEED BETTER IN THE GOOD OLD DAYS?"* is **split into words placed on a two-column grid inside each ring**: left-column words are left-aligned, right-column words are right-aligned, one or two words sit mid-ring. Build a `<ScatterStatement>` component: each word is its own `<span data-word>` positioned on a 12-col × N-row grid (`col`, `row` props) inside the ring's inner square, so words can be animated individually. Words are lilac, `.t-statement`.

---

## 5. LAYOUT, GRID & SPACING

- **Base unit:** 8 px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (Tailwind default scale is fine; do not use odd values).
- **Frame inset:** `--frame: clamp(10px, 2.35vw, 32px)`. The whole site sits inside a black frame of this width; fixed elements respect it.
- **Max width:** `--frame-max: 1920px`; above that, center the frame and let black fill the sides.
- **Desktop poster split (≥ 1024 px):**
  ```css
  .split { display: grid; grid-template-columns: minmax(0, 2.17fr) minmax(0, 1fr); }  /* 68.4 % / 31.6 % */
  ```
  A **32 px seam column** of grey checker sits on the boundary, and the black card overlaps it (see §2 #4, #5).
- **Content grid:** 12 columns, gutter `clamp(12px, 1.6vw, 24px)`.
- **Vertical rhythm:** section padding-block `clamp(64px, 12vw, 192px)`. Pinned sections use full `100svh`.
- **Hairlines / stroke weights:** ring stroke `clamp(6px, .9vw, 12px)`; thin ring/crosshair/icon stroke `clamp(2px, .22vw, 3px)`; hairline 1 px at `lilac-dim 0.2`; strike-through line 1.5 px.
- **Radius:** `0` (only circles are round).
- **Shadows:** none. Depth = overlap + color.
- **Breakpoints (Tailwind defaults):** `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`. Mobile-first.
- **Z-index scale:** photo 0 · panel 10 · seam 15 · rings 20 · statements 25 · black card 30 · nav 50 · grain 90 · transition overlay 100.

---

## 6. SURFACES & TEXTURES (copy these)

### 6.1 Global grain (one fixed layer, in `<App>` root)
```css
.grain {
  position: fixed; inset: -100%; z-index: 90; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: .22; mix-blend-mode: overlay;
  animation: grain .8s steps(8) infinite;
}
@keyframes grain {
  0%{transform:translate(0,0)} 12%{transform:translate(-5%,-8%)} 25%{transform:translate(-10%,5%)} 37%{transform:translate(6%,-12%)}
  50%{transform:translate(-3%,9%)} 62%{transform:translate(9%,3%)} 75%{transform:translate(-8%,-4%)} 87%{transform:translate(4%,10%)} 100%{transform:translate(0,0)}
}
```
Reduced motion: remove the animation (static grain).

### 6.2 Photography treatment (ALL photos)
Photos are **always grayscale, high-contrast, heavily grained**, with a faint cool (lilac) cast. Never color photos.
```css
.photo { position: relative; overflow: hidden; background: var(--grain-0); }
.photo img { width:100%; height:100%; object-fit:cover; filter: grayscale(1) contrast(1.5) brightness(.85); }
.photo::after { content:''; position:absolute; inset:0; background: var(--noise); opacity:.55; mix-blend-mode:overlay; pointer-events:none; } /* --noise = the same SVG data-URI as .grain */
.photo::before { content:''; position:absolute; inset:0; background: var(--color-lilac); opacity:.05; mix-blend-mode:multiply; z-index:1; pointer-events:none; }
```
Add a black fade at the bottom of tall photo fields: `linear-gradient(to bottom, transparent 55%, #000 100%)` overlay.

### 6.3 Pixel-mosaic blocks
Random rectangular blocks (16–64 px, in multiples of 8) laid over the photo with `mix-blend-mode: overlay` and varied opacity (0.15–0.6), clustered around the upper-center of the photo. The hero image also has a **"pixel-resolve" reveal** (§10.4).

### 6.4 Stripes (blue panel)
```css
:root { --stripe-w: clamp(8px, .88vw, 12px); }
.bg-stripes { background: repeating-linear-gradient(90deg, var(--color-blue-500) 0 var(--stripe-w), var(--color-blue-600) var(--stripe-w) calc(var(--stripe-w) * 2)); }
```

### 6.5 Checkers
```css
:root { --check-s: clamp(8px, 1.17vw, 16px); --check-l: clamp(20px, 4.4vw, 60px); }
.bg-check-seam  { background: conic-gradient(var(--color-ray-2) 25%, var(--grain-2) 0 50%, var(--color-ray-2) 0 75%, var(--grain-2) 0) 0 0 / calc(var(--check-s) * 2) calc(var(--check-s) * 2); }
.bg-check-blue  { background: conic-gradient(var(--color-blue-600) 25%, var(--color-blue-500) 0 50%, var(--color-blue-600) 0 75%, var(--color-blue-500) 0) 0 0 / calc(var(--check-l) * 2) calc(var(--check-l) * 2); }
.bg-check-lilac { background: conic-gradient(var(--color-lilac) 25%, transparent 0 50%, var(--color-lilac) 0 75%, transparent 0) 0 0 / 32px 32px; }
```

### 6.6 Dither bar (bottom strip)
A 2-row strip of square blocks (`clamp(10px, 1.2vw, 16px)`) whose **lilac opacity steps up left → right in 6 discrete levels** (0.05 → 1), arranged in a checkerboard (row 2 offset by one block). Build as `<DitherBar>` mapping an array of blocks; never a smooth gradient. On the blue panel the strip continues as lilac/blue checker "teeth".

### 6.7 Serrated left edge
Long thin right-pointing wedges, pitch 26 px, length ≈ 100 px (8 % of frame), alternating black and `grain-1`/`grain-2` noise tones, fading out toward the bottom. SVG `<pattern>` repeated vertically; the blue vertical bar (28 px wide) sits at x 8.4 %; its top 25 % dissolves into black pixel specks.

### 6.8 Sunburst (rays)
Wedge rays tapering to the center, 50 % duty (ray = gap). Rays: black card `--color-ray` over black; blue discs `--color-blue-700` over blue-500; ring-3 backdrop `--color-ray` at 60 % opacity.
```jsx
export function Sunburst({ rays = 36, duty = 0.5, fill = 'var(--color-ray)', className }) {
  const step = 360 / rays, half = (step * duty) / 2;
  const rad = (d) => (d * Math.PI) / 180;
  const p = (a) => `${50 + 50 * Math.cos(rad(a))} ${50 + 50 * Math.sin(rad(a))}`;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {Array.from({ length: rays }, (_, i) => {
        const c = i * step;
        return <path key={i} d={`M50 50 L${p(c - half)} L${p(c + half)} Z`} fill={fill} />;
      })}
    </svg>
  );
}
```

---

## 7. MOTIF LIBRARY (build each as an animatable inline-SVG component in `components/motifs/`)

| Component | Spec |
|---|---|
| `<ScopeRing>` | 480 × 480 viewBox. Blue ring r 228, stroke 12. Side ticks: two 30 × 8 blue bars at the ring's horizontal midline, inside the edge. Center crosshair: four 3 px ticks (length 16, gap 18 from center). Four corner brackets (14 px L-shapes) at ±≈150 px from center. Pixel numeral `"14"` (blue, `font-pixel`, 34 px) right of center. Degree labels (`180` lower-left, `270` lower-right) in lilac mono 12 px. Optional circular text on a path r ≈ 250 starting at the right edge: **site-specific tag text** (e.g. `BRAND *** SECTION *** YEAR`), blue mono 10 px, tracking 0.12em. Props: `size, numeral, labelLeft, labelRight, ringText`. Every part has a `data-` hook (`data-ring`, `data-tick`, `data-crosshair`, `data-bracket`, `data-numeral`) for GSAP. |
| `<Star4>` | Concave 4-point star: `M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z`. Lilac on black, blue on black, black on blue. |
| `<LensStar>` | Horizontal pinched star: `viewBox 0 0 300 60`, `M0 30 C90 28 130 20 150 0 C170 20 210 28 300 30 C210 32 170 40 150 60 C130 40 90 32 0 30Z`. Black on blue. Used in rows of three, 3 rows, tightly stacked. |
| `<ExitSign>` | 60 × 30 px pill: left = running-man pictogram, right = 30 × 30 box with right arrow, colors inverted between the two halves (black pill + lilac pictogram + lilac box with black arrow on blue; reversed on black). Square line caps. |
| `<ConcentricIcon>` | Six concentric circles, r 10…70 step 12, stroke 6, alternating lilac / transparent, with tiny pixel numeral `14` at center. Sits in a blue square tile (156 px) or inside the black card top-left (circle ≈ 60 px). |
| `<Sunburst>` | §6.8. |
| `<Barcode>` | Vertical bars of irregular widths (1–6 px), lilac on black, 28 px wide × 110 px tall. |
| `<RegMark>` | `+` mark: 11 px, 1.5 px stroke, lilac (or black on blue). Rows of three: `+ + +`. |
| `<Asterisks>` | `***` in mono 14 px. |
| `<ArrowLine>` | Label + line + arrowhead: `THEN ←——— NOW` (mono 11 px, 1.5 px line, 6 px arrowhead). Vertical variant rotates −90°. |
| `<CheckerIcon>` | Two 28 px pixel "X-checker" squares (blue on lilac) used in spec cards. |
| `<TickRow>` | Short 8 × 2 px dashes scattered at frame corners/edges as registration marks. |
| `<Grain>` | §6.1. |
| `<DitherBar>` | §6.6. |
| `<Sawtooth>` | §6.7. |

Rule: every **new icon** must be geometric, sharp, 2–3 px stroke, **square caps and miter joins**, one flat color from the tokens.

---

## 8. COMPONENTS

### 8.1 Buttons
Anatomy: `[ LABEL ][ ARROW BOX ]`. Label: grotesk 800, `font-stretch 110%`, uppercase, tracking `0.12em`. Arrow box: square (height × height) in the contrasting color holding a right-arrow (2.5 px stroke, square caps) — echoes the exit sign.

| Size | Height | Padding-x | Label size |
|---|---|---|---|
| `lg` | 56 px | 24 px | 13 px |
| `md` | 48 px | 20 px | 12 px |
| `sm` | 40 px | 16 px | 11 px |

| Variant | Surface | Fill / text / arrow box |
|---|---|---|
| `solid` (primary) | black / photo | bg lilac · text black · arrow box black w/ lilac arrow |
| `blue` | black | bg blue-500 · text lilac · arrow box lilac w/ blue arrow |
| `ink` | blue panel | bg black · text lilac · arrow box lilac w/ black arrow |
| `outline` | black | 2 px lilac border · text lilac · transparent |
| `link` | any | mono 12 px uppercase, text only |

States:
- **Hover:** a stepped fill wipe — an inner `::before` layer in the hover color scales X `0 → 1` from the left using `transition: transform .36s steps(6)` (pixel-stepped, not smooth); label color swaps; arrow box translates `4px` right (`.25s expo-out`). `solid → blue fill`, `blue → lilac fill`, `ink → blue-400 fill`, `outline → lilac fill + black text`.
- **Focus-visible:** `outline: 3px solid var(--color-blue-500); outline-offset: 3px` (on blue surfaces use lilac).
- **Active:** `scale(.97)` + 2 px horizontal glitch offset for 80 ms.
- **Disabled:** opacity .4, no hover motion, `cursor: not-allowed`.
- **Link variant hover:** a 1.5 px line draws through the middle of the text (strike-through motif), `scaleX 0 → 1` from the left, `.35s expo-out`.
- **Circular ring button** (back-to-top, next/prev): 64 px, 6 px blue ring, tiny crosshair center, rotates 90° on hover (`.5s power3.inOut`).
- Touch targets ≥ 44 × 44 px. Hover effects must also be mapped to `:active` for touch.

### 8.2 Cards (4 types — all `radius 0`, no shadow, grain applies)
1. **Spec card** (default info card) — bg lilac, padding 20–24 px, aspect ≈ 2 : 1 (min-height 150 px). Top: `.t-card-title` in blue-500. Below: `<CheckerIcon>`. Bottom: `<dl>` rows in `.t-micro` (`dt` blue-700, `dd` ink), two columns, 4 px row gap. Hover: background → black, title stays blue, text → lilac, a `<Sunburst>` (duty .5, `ray` color) fades/rotates in the top-right corner (`.6s expo-out`, 20° rotation).
2. **Black card** (feature/story) — bg black, `<Sunburst>` fills the card at `ray` color, `<ConcentricIcon>` top-left, rotated labels set with `writing-mode: vertical-rl; transform: rotate(180deg)` in `.t-micro`, a vertical `<ArrowLine>` (THEN at top, NOW at bottom) down the center. Add a 1 px lilac-dim hairline when the card sits on pure black.
3. **Photo card** — `.photo` treatment (§6.2) + one `<ScopeRing>` overlay + one `.t-statement` line.
4. **Blue card** — `.bg-stripes` with black text (large/bold only), one `<Sunburst>` disc, `<ExitSign>`.

Card entrance: clip-path wipe (§10.3). Card grid gap: `clamp(12px, 1.6vw, 24px)`; cards may overlap by 8–16 px at the grid edges for the layered look.

### 8.3 Navigation (fixed, minimal)
- Fixed inside the frame, height 64 px, transparent (no blur, no border). Left: `<ConcentricIcon>` mark (40 px) + wordmark in `.t-micro` bold. Right (≥ 1024 px): links `+ ABOUT` in `.t-micro` separated by `***`. Active link: lilac with a 1.5 px line through it. No hide-on-scroll.
- **Mobile (< 1024 px):** ring button (64 px) toggles a full-screen overlay (black bg, `.bg-check-seam` strip on the left edge). Items are `.t-display-md` stacked with `<RegMark>` between; overlay opens with the checker-tile cover (§12). Lenis is stopped while open (`lenis.stop()`).

### 8.4 Footer / outro block
Black. Contains: `.t-serif` closing line (two lines, second indented 12 %), `<DitherBar>`, blue baseline bar (16 px tall, full width), `<ArrowLine>` "THEN ← NOW", ring back-to-top button, micro legal text in `.t-micro lilac-dim`.

### 8.5 Section header pattern (every section)
```
<RegMark ×3/>   <span class="t-micro">02 / 06</span>   <Asterisks/>
<h2 class="t-display-lg">…</h2>
<p class="t-statement">short supporting claim (≤ 14 words)</p>
```

### 8.6 Labels / tags
`.t-micro` text with a 1 px lilac border, padding 4 × 8 px, no radius. Selected state: lilac fill + black text.

### 8.7 Dividers
1 px lilac-dim line with a `<RegMark>` at both ends, or the `<ArrowLine>`. Never a thick or colored rule except the blue baseline bar.

### 8.8 Form fields (only when requested)
Label above in `.t-micro`. Field: 2 px lilac border, no radius, height 56 px, text lilac `.t-body`, placeholder lilac-dim. Focus: border blue-500 + four 14 px crosshair corner brackets animate in. Error: border + message in lilac with a `***` prefix (no red — there is no red in this system). Validation messages must have text, not only color.

### 8.9 Images, video, icons
- Photos: §6.2 only. Aspect ratios: 2:3 (poster), 1:1, 16:9. Reveal with clip-path + pixel-resolve (§10).
- Icons: only from §7 or built to the §7 rule.
- No emoji, no stock illustrations, no colored imagery.

### 8.10 Content voice
Short, uppercase, high-contrast statements and questions (≤ 14 words); THEN/NOW pairs; years and numbers in pixel numerals; `+` and `***` as punctuation between blocks; sentence-case body text only for long reading.

---

## 9. SECTION ARCHETYPES (page templates)

Every section is `<section data-section data-archetype="…">`. A page is a sequence of archetypes that **tells the story THEN → NOW**. Copy below is poster placeholder text — replace with real content, keep the structure.

> **Rule:** no two consecutive sections may share the same primary intro (see §9.8). Each section = 1 primary intro + up to 2 supporting effects from §10.

### 9.1 A — Preloader (first visit only)
- **Layout:** black screen; centered `<ScopeRing>` sized `min(70vmin, 480px)`; pixel numeral counter (`00 → 100`) in the ring center; `<DitherBar>` along the bottom as a progress bar.
- **Timing (≈ 2.6 s, minimum 1.8 s even if assets are ready):** ring stroke draws with progress → counter ticks (`snap`) → at 100: ring scales up (`expo.in`, 0.7 s) until blue fills the screen → blue splits into vertical stripe columns that scaleY-out downward (`stagger 0.02`, 0.8 s) revealing the hero.
- **Rules:** `lenis.stop()` during; `<html data-covering="true">` until done, then clear it and dispatch `page:reveal`. Reduced motion: 0.3 s fade, no counter animation.

### 9.2 B — Hero "Poster"
- **Layout (≥ 1024):** the §2 composition: photo field left, blue panel right, seam checker, three stacked rings with the scattered question, lilac stacked NOSTALGIA-style title, black card, spec card, dither strip, baseline bar. **Mobile:** §13.
- **Intro timeline (seconds):**
  - 0.0–0.8 photo pixel-resolves (§10.4); grain on.
  - 0.2–1.2 sawtooth edge + blue vertical bar draw downward (`scaleY 0→1`, origin top).
  - 0.4–1.4 rings 1→3 stroke-draw in sequence (`0.3` stagger), crosshairs/ticks pop in with `steps(4)` opacity.
  - 0.6–1.6 title syllable lines slide in from alternating sides (`xPercent ∓12`), with 2-frame glitch jitter (±8 px) before settling.
  - 0.8–1.8 blue panel wipes in right → left (`clip-path inset(0 0 0 100%) → inset(0)`), stripes `scaleY` stagger 0.02.
  - 1.2–2.2 scatter-statement words appear (`autoAlpha`, `y 24 → 0`, stagger 0.04); `<RegMark>`/`***` pop with stepped opacity.
  - 1.6 black card drops from the top (`yPercent -100 → 0`, 1.0 s `expo.out`); 2.0 spec card clip-wipes in.
  - Idle animations start (§10.5).
- **Scroll behavior:** layers parallax (§10.6); on leave the rings scale to 0.9 and fade, title lines slide out in opposite directions.

### 9.3 C — Pinned Question (rings)
- **Layout:** pinned `100svh`. Left: three `<ScopeRing>`s stacked tangent holding `<ScatterStatement>` words; right: copy column (`.t-statement`) and a ring button.
- **Scroll (pin `end: '+=300%'`, `scrub: true`):** 3 beats. Beat N: ring N rotates its crosshair/ticks (0 → 90°×N), its words appear word-by-word, degree labels update (`180` at 33 %, `270` at 66 %), the other rings dim to 0.35 opacity. Final beat: all rings re-light and the small outline-ring pair + `THEN ← NOW` arrow draw in.
- **Mobile:** no pin; rings become full-width and each beat is a normal ScrollTrigger reveal.

### 9.4 D — Then → Now Timeline
- **Layout:** full-bleed black panel with `<Sunburst>` backdrops; horizontal track of 4–6 "era" columns (year in `.t-numeral`, `.t-statement` title, `.t-body` text); vertical-rotated labels; `<ConcentricIcon>` top-left; `<ArrowLine>` along the bottom.
- **Scroll (pin, `end: '+=' + (eras*100) + '%'`, `scrub: true`):** track translates `xPercent 0 → -(eras-1)/eras*100`; year counter ticks `1997 → 2025` (mapped to progress, `snap`); arrow line draws; sunbursts rotate `progress × 180°`; the active era is lilac, others lilac-dim.
- **Mobile:** vertical list; each era reveals on enter; a vertical line draws down the side as you scroll.

### 9.5 E — Blue Takeover
- **Layout:** full-width `.bg-stripes` section with `.bg-check-blue` band on top, two `<Sunburst>` discs, justified black statement (`.t-justify`, ≥ 18.66 px bold), `<LensStar>` rows, `1997 … 2025` micro row, black stretched title.
- **Scroll (pin `end: '+=120%'`):** blue wipes over the previous section (`clip-path inset(0 0 0 100%) → inset(0)`, scrub); statement words fill in; a strike-through line draws through the key phrase ("IS —— NOW"); lens-stars stretch `scaleX 0.4 → 1` in a stagger; "NOW" switches from outline to solid.
- **Mobile:** no pin; trigger-based wipe.

### 9.6 F — Card Grid
- **Layout:** 1 col (mobile) / 2 col (md) / 3 col (xl) grid of §8.2 cards (mix Spec cards with one Photo or Blue card for rhythm); section header (§8.5) above.
- **Intro:** cards clip-wipe in, alternating directions (left / bottom / right), `S.cards` stagger; inner content follows 0.3 s later.
- **Hover:** §8.2. **Outro:** cards fade/translate out in reverse order.

### 9.7 G — Outro / Footer
- **Layout:** §8.4.
- **Intro:** `.t-serif` lines mask-up (`lines` stagger 0.15); `<DitherBar>` blocks fill left → right with `steps` (0.8 s total); baseline bar `scaleX 0 → 1`; ring button rotates in.
- **Idle:** ring button rotates 360° every 12 s (paused out of view).

### 9.8 Intro library for NEW sections (pick one primary, rotate through them)
| Code | Intro | Recipe |
|---|---|---|
| A | Checker dissolve | Tiles (`.bg-check-*` cells as divs) `scale 1 → 0`, random stagger over 0.6 s |
| B | Stripe wipe | Stripe columns `scaleY 1 → 0`, stagger 0.02 from left |
| C | Ring expand | `<ScopeRing>` scales `0.6 → 1` while stroke draws, content fades in inside |
| D | Sunburst spin-in | `<Sunburst>` rotates −45° → 0 and `scale 0.8 → 1` with `expo.out` |
| E | Slice glitch | Display lines slide from alternating sides + ±8 px jitter for 2 frames |
| F | Pixel counter | Numerals tick up with `snap`, label types in with stepped opacity |
| G | Line draw | Strike-through/arrow lines `scaleX 0 → 1`, text appears behind them |
| H | Mask-up lines | `SplitText` lines mask reveal, `yPercent 110 → 0` |

---

## 10. MOTION SYSTEM

### 10.1 Tokens (`src/lib/motion.js` — import these, never hardcode)
```js
export const D = { micro: 0.25, base: 0.6, text: 1.0, section: 1.4, tile: 0.45 };      // seconds
export const E = { out: 'expo.out', inOut: 'power3.inOut', in: 'power3.in', step: 'steps(6)' };
export const S = { chars: 0.02, words: 0.05, lines: 0.08, cards: 0.12, tiles: 0.5 };     // stagger (tiles = total amount)
export const OFFSET = { y: 60, x: 80 };                                                  // px
export const TRIGGER = { start: 'top 80%', end: 'bottom 20%' };
```
Allowed eases: `expo.out`, `power3.inOut`, `power3.in`, `steps(n)`, `none` (scrub). **No** `back`, `elastic`, `bounce` or spring.

### 10.2 Properties
Animate **only** `transform` (x, y, scale, rotate), `opacity/autoAlpha`, `clip-path`, SVG `stroke-dashoffset`. Never animate `width/height/top/left/margin/box-shadow/filter` on large elements.

### 10.3 Per-element rules (every new element must follow its row)

| Element | Intro (entering view) | Outro (leaving view) | Duration / stagger |
|---|---|---|---|
| Display heading | `SplitText` chars in line masks, `yPercent 110 → 0`, 2-frame glitch jitter on the first char row | reverse at 2× speed | `D.text` / `S.chars` |
| Statement | words `autoAlpha 0 → 1`, `y 24 → 0` | reverse | 0.8 s / `S.words` |
| Body paragraph | lines mask-up | reverse | `D.text` / `S.lines` |
| Micro label / numeral | stepped opacity `steps(4)`; counters tick with `snap` | reverse | `D.micro` |
| Container / card / panel | `clip-path: inset(100% 0 0 0) → inset(0)` (direction mirrors scroll direction), then inner content `y 24 → 0` stagger 0.08 delayed 0.3 s | clip back + fade | 1.0 s `E.out` |
| Photo | clip wipe + `scale 1.15 → 1` + pixel-resolve (hero / image-reveal only) | fade | 1.2 s |
| SVG ring / line / arrow | stroke draw (`stroke-dashoffset`) or `scaleX 0 → 1` (origin left) | reverse | 0.9 s |
| Sunburst | `rotate −45° → 0`, `scale .8 → 1` | rotate out +30° / fade | 1.1 s `E.out` |
| Button | part of its container's stagger, `y 16 → 0` | with container | `D.base` |
| Stripes / checkers | scaleY / tile scale stagger | reverse | 0.8 s / `S.tiles` |

### 10.4 Pixel-resolve (photo reveal)
Draw the loaded image into an offscreen canvas at `width/block × height/block`, scale it up with `imageSmoothingEnabled = false`, and step the block size `[48, 24, 12, 6, 1]` px, 90 ms per step; then swap to the real `<img>`. Use only for the hero image and image-reveal components. Skip below 768 px and under reduced motion (use a clip wipe).

### 10.5 Idle animations (the ONLY allowed ones)
1. Grain (§6.1). 2. `<Sunburst>` slow rotation (`360°` over 60 s, linear, infinite) — paused while off-screen. 3. `<Star4>` pulse (`scale .9 ↔ 1.1`, 2.4 s, `power1.inOut`, yoyo). 4. `***` / `<RegMark>` stepped blink (`opacity 1 ↔ .3`, `steps(1)`, every 1.2 s). 5. Footer ring button rotation (§9.7). Pause idle animations off-screen via `ScrollTrigger.create({ trigger, onToggle: self => tween.paused(!self.isActive) })`.

### 10.6 Parallax layers (scrubbed `yPercent` across the section's travel)
photo −6 · blue panel +4 · scatter statements −14 · micro marks −24 · rings 0 (anchor). Parallax is disabled below 768 px.

### 10.7 Helpers (copy into `src/lib/motion.js`)
```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(ScrollTrigger, SplitText);

/** Direction-aware container reveal: in on enter (from below when scrolling down, from above when scrolling up), out on leave. */
export function reveal(trigger, targets, { y = OFFSET.y, duration = D.text, stagger = S.words, ease = E.out } = {}) {
  gsap.set(targets, { y, autoAlpha: 0 });
  const play = (dir) => gsap.fromTo(targets, { y: dir * y, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration, stagger, ease, overwrite: true });
  const hide = (dir) => gsap.to(targets, { y: -dir * y * 0.5, autoAlpha: 0, duration: D.base, ease: E.in, overwrite: true });
  return ScrollTrigger.create({
    trigger, start: TRIGGER.start, end: TRIGGER.end,
    onEnter: () => play(1), onEnterBack: () => play(-1),
    onLeave: () => hide(1), onLeaveBack: () => hide(-1),
  });
}

/** Masked SplitText reveal that plays on enter / re-enter and reverses on leave. unit: 'chars' | 'words' | 'lines' */
export function splitReveal(trigger, el, { unit = 'lines', stagger = S.lines, duration = D.text } = {}) {
  let tl;
  SplitText.create(el, {
    type: 'chars,words,lines', mask: 'lines', autoSplit: true,
    onSplit(self) {
      tl?.kill();
      tl = gsap.timeline({ paused: true }).fromTo(self[unit], { yPercent: 110 }, { yPercent: 0, duration, stagger, ease: E.out });
    },
  });
  return ScrollTrigger.create({
    trigger, start: TRIGGER.start, end: TRIGGER.end,
    onEnter: () => tl.timeScale(1).play(), onEnterBack: () => tl.timeScale(1).play(),
    onLeave: () => tl.timeScale(2).reverse(), onLeaveBack: () => tl.timeScale(2).reverse(),
  });
}
```
Usage inside any section (this is the pattern every section must follow):
```jsx
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { reveal, splitReveal } from '../lib/motion';
gsap.registerPlugin(useGSAP);

export default function Example() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {   // nothing is hidden when reduced motion is on
      splitReveal(root.current, root.current.querySelector('[data-split]'), { unit: 'lines' });
      reveal(root.current, root.current.querySelectorAll('[data-reveal]'));
    });
  }, { scope: root });
  return <section ref={root} data-section>…</section>;
}
```
Pinned/scrubbed pattern:
```js
const mm = gsap.matchMedia();
mm.add({ desktop: '(min-width: 1024px)', ok: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
  const { desktop, ok } = ctx.conditions;
  if (!ok || !desktop) return;                                   // mobile / reduced → normal reveals instead
  gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=300%', pin: true, scrub: true, anticipatePin: 1 } })
      .to(/* beats */);
});
```

---

## 11. SCROLL SYSTEM (Lenis + GSAP ScrollTrigger)

**Lenis drives scroll; GSAP's ticker drives Lenis; ScrollTrigger reads Lenis.** Never run a second scroll library or a second RAF loop.

```jsx
// src/components/motion/SmoothScroll.jsx
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

let instance = null;
export const getLenis = () => instance;

export default function SmoothScroll({ children }) {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // native scroll
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true });
    instance = lenis;
    const raf = (t) => lenis.raf(t * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); instance = null; };
  }, []);
  return children;
}
```
**Timing rules**
| What | Value |
|---|---|
| Reveal trigger | `start: 'top 80%'` (element top reaches 80 % of viewport) |
| Out trigger | `end: 'bottom 20%'` |
| Pinned sections | `start: 'top top'`, `end: '+=' + beats × 100 + '%'`, `scrub: true`, `pin: true`, `anticipatePin: 1` |
| Beat length | 100 % of viewport height per beat |
| Parallax | scrubbed, `ease: 'none'` |
| After fonts load / route change / images load | `ScrollTrigger.refresh()` |
| Overlays (mobile menu, transition) | `lenis.stop()` while open, `lenis.start()` after |
| Nested scrollable areas | add `data-lenis-prevent` |
| Anchor links | handled by Lenis (`anchors: true`) |

**Both directions:** every reveal must define `onEnter`, `onEnterBack`, `onLeave`, `onLeaveBack` (use `reveal()` / `splitReveal()`). Scrolling up must re-play the intro, mirrored (§10.7). Never use `once: true`.

---

## 12. PAGE TRANSITIONS, INTRO & OUTRO

**Routing:** React Router. **Every internal link uses `<TransitionLink>`** (never a bare `<Link>`/`<a>` for internal navigation).

**Sequence (≈ 1.4 s total):**
1. Click → `lenis.stop()`, `<html data-covering="true">`.
2. Outro: current page content (`[data-out]`) `y −30`, `autoAlpha 0`, 0.35 s `power3.in`, stagger 0.02 — **simultaneously** with the cover.
3. Cover: full-screen **checker-tile grid** (tiles blue-500 / blue-600 / black / a few lilac) `scale 0 → 1.02`, random stagger over `S.tiles` (0.5 s), 0.45 s each.
4. At full cover: `navigate(to)`, `lenis.scrollTo(0, { immediate: true })`, double-rAF `ScrollTrigger.refresh()`.
5. Uncover: clear `data-covering`, dispatch `page:reveal`; tiles `scale 1.02 → 0`, random stagger. The new page's opener intro starts on `page:reveal`.
6. `lenis.start()`, unlock.

```jsx
// src/components/motion/TransitionProvider.jsx
import { createContext, useCallback, useContext, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from './SmoothScroll';
import { D, E, S } from '../../lib/motion';

const Ctx = createContext({ go: () => {} });
export const useTransition = () => useContext(Ctx);

const tileClass = (i) => (i % 7 === 0 ? 'bg-lilac' : i % 3 === 0 ? 'bg-black' : i % 2 ? 'bg-blue-500' : 'bg-blue-600');

export function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const overlay = useRef(null);
  const busy = useRef(false);

  const grid = useMemo(() => {
    const cols = window.innerWidth < 768 ? 8 : 16;
    const size = Math.ceil(window.innerWidth / cols);
    return { cols, size, count: cols * Math.ceil(window.innerHeight / size) };
  }, []);

  const go = useCallback((to) => {
    if (busy.current || to === pathname) return;
    busy.current = true;
    const root = document.documentElement;
    const tiles = overlay.current.querySelectorAll('[data-tile]');
    const stagger = { amount: S.tiles, from: 'random' };
    root.dataset.covering = 'true';
    getLenis()?.stop();
    gsap.set(overlay.current, { pointerEvents: 'all' });
    gsap.timeline()
      .to(document.querySelectorAll('[data-out]'), { autoAlpha: 0, y: -30, duration: 0.35, ease: E.in, stagger: 0.02 }, 0)
      .to(tiles, { scale: 1.02, duration: D.tile, ease: E.inOut, stagger }, 0)
      .add(() => {
        navigate(to);
        getLenis()?.scrollTo(0, { immediate: true });
        requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
      })
      .add(() => { delete root.dataset.covering; window.dispatchEvent(new Event('page:reveal')); }, '+=0.1')
      .to(tiles, { scale: 0, duration: D.tile, ease: E.inOut, stagger })
      .add(() => { gsap.set(overlay.current, { pointerEvents: 'none' }); getLenis()?.start(); busy.current = false; });
  }, [navigate, pathname]);

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div ref={overlay} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] grid"
           style={{ gridTemplateColumns: `repeat(${grid.cols}, ${grid.size}px)`, gridAutoRows: `${grid.size}px` }}>
        {Array.from({ length: grid.count }, (_, i) => (
          <div key={i} data-tile className={tileClass(i)} style={{ transform: 'scale(0)' }} />
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function TransitionLink({ to, children, ...rest }) {
  const { go } = useTransition();
  return (
    <a href={to} {...rest} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault(); go(to);
    }}>{children}</a>
  );
}
```
Wrap order in `main.jsx`: `<BrowserRouter><SmoothScroll><TransitionProvider><App/></TransitionProvider></SmoothScroll></BrowserRouter>`.

**Page opener rule:** only the first-viewport intro of a page waits for the reveal; everything below uses ScrollTrigger.
```js
// src/lib/motion.js
export function whenRevealed(fn) {
  if (document.documentElement.dataset.covering !== 'true') { fn(); return () => {}; }
  window.addEventListener('page:reveal', fn, { once: true });
  return () => window.removeEventListener('page:reveal', fn);
}
// in a page opener: const tl = gsap.timeline({ paused: true })…;  return whenRevealed(() => tl.play());   // returned fn = useGSAP cleanup
```
`index.html` must start with `<html lang="en" data-covering="true">` (cleared by the preloader, or immediately if the preloader is skipped).

**Variants:** default = checker tiles. For specific routes you may swap to **stripe wipe** (17 vertical blue stripe columns `scaleY 0 → 1` stagger 0.02 from left, black underlay) — only if asked. Reduced motion: replace the whole transition with a 0.2 s opacity crossfade.

---

## 13. RESPONSIVE RULES (must work at 360 → 1920+ px, portrait & landscape)

| Breakpoint | Layout | Motion changes |
|---|---|---|
| **base (< 640)** | Single column. Frame 10 px. Poster composition **stacked**: photo field with rings first, blue panel becomes a full-width band section below (stripes stay vertical), black card becomes a full-width block, spec card full width. Rings `min(86vw, 380px)` stacked tangent. Display type ≈ 22 vw per line. | No pin, no horizontal scroll, no parallax, no pixel-resolve. Reveals via ScrollTrigger. Hover → `:active`. |
| **sm / md (640–1023)** | 2-column where it helps (cards). Rings ≈ 60 vw. Blue panel is a half-width side band on landscape tablets. | Same as base; simple reveals. |
| **lg (≥ 1024)** | Full poster split (68.4 / 31.6) with seam column and overlapping black card. | Pinned sequences, horizontal timeline, parallax, pixel-resolve enabled. |
| **xl / 2xl (≥ 1280)** | Same as lg, type and rings scale with `clamp()`. | Same. |
| **> 1920** | Frame centered at 1920 px, black on the sides. | Same. |

Rules:
- Mobile-first; build base styles first, enhance with `md:`/`lg:`/`xl:`.
- Fluid sizing with `clamp()` and `vw`, never fixed px for type and rings.
- Viewport units: `svh`/`dvh` (not `vh`) for full-height sections. Respect `env(safe-area-inset-*)` for fixed elements.
- **Mobile `ring` + text rule:** rings keep tangent stacking; words in rings reflow into the 2-column scatter at ≥ 640 px and into a centered 3-line stack below that.
- No horizontal page scroll at any width (`overflow-x: clip` on the root).
- Use `gsap.matchMedia()` for every breakpoint-dependent animation so triggers are created/reverted correctly on resize/orientation change.
- Test widths: 360, 390, 768, 1024, 1440, 1920.

---

## 14. ACCESSIBILITY

- **Reduced motion:** `gsap.matchMedia('(prefers-reduced-motion: reduce)')` → no scroll-linked animation, no pin, native scroll (no Lenis), static grain, preloader reduced to a 0.3 s fade, transitions reduced to a crossfade. **Content must be visible and in final state by default** — only hide elements inside the motion code (as in `reveal()`), never in CSS.
- Decorative motifs: `aria-hidden="true"`. Real content never lives only inside an SVG or image.
- Headings: one `h1` per page; sequential `h2`/`h3`. Split-text animation must not break reading: keep the original text accessible (SplitText `aria-label` is set automatically; keep it).
- Focus: visible, 3 px blue (lilac on blue) outline with 3 px offset; logical order; mobile menu traps focus and closes on `Esc`.
- Interactive targets ≥ 44 × 44 px. Link text must be descriptive.
- Respect the contrast rules in §3.
- Meaningful images need `alt`; decorative images `alt=""`.

---

## 15. PERFORMANCE

- Animate only `transform`, `opacity`, `clip-path`, `stroke-dashoffset`.
- One global grain layer only. No `backdrop-filter`. `mix-blend-mode` only on the grain and photo overlays.
- `will-change` only on elements while they animate (set in GSAP, remove after).
- Always clean up: every animation lives in `useGSAP` with a `scope`; use `gsap.matchMedia()`; no stray `ScrollTrigger.create` outside a context.
- Photos: AVIF/WebP, hero ≤ 250 KB, `loading="lazy"` below the fold, explicit `width/height` to prevent layout shift.
- SVG motifs inline and small; the tile grid ≤ 400 tiles.
- Pause idle animations off-screen (§10.5). Disable parallax and pixel-resolve < 768 px.
- Call `ScrollTrigger.refresh()` after fonts, images and route changes.

---

## 16. PROJECT SETUP & TAILWIND THEME

**Install:** `npm i react-router-dom gsap @gsap/react lenis` · `npm i -D tailwindcss @tailwindcss/vite` (Tailwind v4, Vite plugin).

**`src/index.css`**
```css
@import "tailwindcss";

@theme {
  --color-*: initial;
  --color-transparent: transparent;
  --color-current: currentColor;
  --color-black: #000000;
  --color-ink: #050507;
  --color-blue-400: #3A82F7;
  --color-blue-500: #0F67F5;
  --color-blue-600: #0B5BDC;
  --color-blue-700: #0A4BB8;
  --color-lilac: #DAD3F5;
  --color-lilac-dim: rgb(218 211 245 / 0.6);
  --color-ray: #1A1A1F;
  --color-ray-2: #26262C;
  --color-grain-0: #0D0D12;
  --color-grain-1: #3A3A45;
  --color-grain-2: #8F8FA0;
  --color-grain-3: #BDBDD0;

  --font-grotesk: "Archivo", "Helvetica Neue", Arial, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-mono: "Space Mono", ui-monospace, monospace;
  --font-pixel: "Pixelify Sans", ui-monospace, monospace;

  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-power3-inout: cubic-bezier(0.65, 0, 0.35, 1);
}

:root { --frame: clamp(10px, 2.35vw, 32px); --frame-max: 1920px; }
html { background: #000; color: var(--color-lilac); font-family: var(--font-grotesk); overflow-x: clip; }
body { background: #000; }
/* + §3 selection/scrollbar, §4.2 type classes, §6 textures/patterns */
```

**Folder structure**
```
design/reference.jpg
DESIGN.md
src/
  lib/motion.js                      (tokens + helpers, §10)
  styles/index.css
  components/
    motifs/   ScopeRing, Sunburst, Star4, LensStar, ExitSign, ConcentricIcon, Barcode, RegMark, Asterisks, ArrowLine, CheckerIcon, TickRow, DitherBar, Sawtooth, Grain
    motion/   SmoothScroll, TransitionProvider (+TransitionLink), Preloader, ScatterStatement, SplitHeading
    ui/       Button, SpecCard, BlackCard, PhotoCard, BlueCard, Nav, Footer, SectionHeader, Tag, Field
  sections/   (one file per archetype, §9)
  pages/
  main.jsx · App.jsx
```

---

## 17. RECIPES — WHAT TO DO WHEN ASKED TO ADD…

**A page**
1. Add a route + page component in `pages/`; page root has `data-page`.
2. Compose it from §9 archetypes (opener = Hero-type or a smaller poster-style opener; never a blank white/plain page).
3. Mark outro-able elements with `data-out`. Opener intro uses `whenRevealed` (§12); lower sections use `reveal`/`splitReveal`.
4. Add the nav link via `<TransitionLink>`. Check §13 and §18.

**A section**
1. Pick an archetype (§9) or compose a new one from motifs + the next unused intro from §9.8 (not the same as the previous section's).
2. Add the §8.5 section header. Add 2–4 micro-marks (`RegMark`, `Asterisks`, `TickRow`, `ArrowLine`) from §7.
3. Add `data-section`, `data-reveal`/`data-split` hooks; wire motion in `useGSAP` + `gsap.matchMedia()`; define the mobile variant.

**A card**
1. Use one of the four §8.2 types; don't invent a fifth.
2. Include hover + focus + active states; clip-wipe intro with stagger inside its grid; keep `radius 0`, no shadow.

**A button / link**
1. `<Button variant size>` from §8.1 (arrow box, stepped hover wipe, glitch active). Internal navigation via `<TransitionLink>`.
2. Pick the variant by **surface** (black → `solid`/`blue`/`outline`; blue → `ink`).

**Content / text**
1. Choose the type class from §4.2 by role. Uppercase statements ≤ 14 words; sentence-case `.t-body` for long reading, ≤ 45 words per paragraph, max 56ch.
2. Add `data-split` (headings/paragraphs) or `data-reveal` (blocks). Respect the surface → text color pairing (§3).

**An image**
1. Wrap in `.photo` (§6.2). Aspect 2:3 / 1:1 / 16:9. Add alt text. Clip-wipe + `scale 1.15 → 1` intro.

**An element / icon / decoration**
1. Reuse a §7 motif. If new: geometric, sharp, 2–3 px stroke, square caps, one token color, `aria-hidden`.

---

## 18. PRE-DELIVERY CHECKLIST (must all pass)

- [ ] Only tokens from §3; fonts from §4; no new colors/fonts/radii/shadows; no pure white.
- [ ] Correct type class for each text role; correct surface → text color pairing.
- [ ] Sharp corners; overlaps/layering used; micro-marks present; grain/photo treatment applied.
- [ ] Motifs reused from §7 (or new ones follow the §7 rule).
- [ ] Intro **and** outro defined; works scrolling down **and** up (`onEnter/onEnterBack/onLeave/onLeaveBack`); no `once: true`.
- [ ] Motion uses `lib/motion.js` tokens and only allowed eases/properties; no extra idle animations.
- [ ] Hover, focus-visible, active and disabled states exist; touch (`:active`) mapped.
- [ ] Responsive at 360 / 390 / 768 / 1024 / 1440 / 1920; no horizontal scroll; mobile variant of any pin/horizontal effect.
- [ ] Reduced-motion path works; content visible by default.
- [ ] Internal links use `<TransitionLink>`; page opener uses `whenRevealed`; `ScrollTrigger.refresh()` after layout-changing events.
- [ ] Decorative SVG `aria-hidden`; alt text; heading order; contrast rules met.
- [ ] Nothing was added beyond what was requested.

---

## 19. DO / DON'T

**DO** — black + blue + lilac only · wide uppercase bold statements · overlap layers · technical micro-marks · stepped/mechanical motion · wipes, line draws, ring rotations, glitch slices · grain everywhere · pixel numerals for numbers/years · serif italic for emotional lines.

**DON'T** — rounded corners · shadows · gradients (except the defined stripe/checker/dither patterns and the photo fade) · pure white · extra hues (no red errors, no green success) · springy/bouncy easing · colored photos · stock icons/emoji · centered "template" layouts · smooth fades as the only animation · adding unrequested features, sections, libraries or animations.
