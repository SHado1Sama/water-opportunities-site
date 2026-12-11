# Design System: Water & Environmental Engineering Opportunities Board

Extracted from the live `styles.css` on 10 Dec 2026 during the design-floor
audit. This file documents the tokens actually in use. When a token changes
in `styles.css`, update this file in the same deploy.

## Colour tokens

Forest green palette on a pale green-grey page. Contrast ratios are WCAG 2.x
relative-luminance ratios measured 10 Dec 2026. Floors: body text 4.5:1,
large text and essential UI boundaries 3:1.

| Token | Value | Used for | Contrast (key pairs) |
|---|---|---|---|
| `--deep` | `#0e3b24` | Headings, header gradient, brand | 12.30:1 on `--card`; `--on-dark` on it 11.88:1 |
| `--deep-2` | `#082a19` | Header gradient start | `--on-dark` on it 14.64:1 |
| `--blue` | `#1c7a44` | Links, header gradient end | 5.25:1 on `--card`; 4.92:1 on `--bg`; `--on-dark` on it 5.07:1 |
| `--teal` | `#35a06a` | Accents, secondary-button borders, hover borders | 3.22:1 on `--card` (UI only, never body text) |
| `--teal-dark` | `#14532d` | Primary buttons, focus outlines, active states | 8.91:1 on `--card`; `--on-dark` on it 8.61:1 |
| `--bg` | `#f3f6f3` | Page background | `--ink` on it 14.58:1 |
| `--card` | `#fbfdfb` | Card and panel background (green-tinted paper; pure `#fff` retired by the sloplint 7a pass) | `--ink` on it 15.53:1 |
| `--on-dark` | `#f4faf5` | Text on dark green (buttons, header, active pills) | 8.61:1 on `--teal-dark`; 5.07:1 on `--blue`; 11.88:1 on `--deep` |
| `--ink` | `#1c2420` | Body text | 15.53:1 on `--card`; 14.58:1 on `--bg` |
| `--muted` | `#52645a` | Secondary text, meta lines | 6.17:1 on `--card`; 5.79:1 on `--bg`; 5.95:1 on `#f6f9f6` |
| `--line` | `#d8e2d9` | Decorative hairlines (card edges, dividers) | 1.33:1 on white, decorative only; cards also carry shadow separation |
| `--line-strong` | `#5f7a68` | Form-control and small-button borders | 4.70:1 on white; 4.60:1 on `#fbfdfb` |
| `--amber` | `#b7791f` | Bookmark/saved borders and icon accents | 3.64:1 on white (UI only) |
| `--amber-text` | `#8a5a12` | Amber when it is text (saved-state labels) | 5.91:1 on white; 5.48:1 on `#fdf6e3` |
| `--red` | `#b3261e` | Urgent deadlines, danger buttons | 6.54:1 on white; 5.72:1 on `#fdecea` |

Badge pairs (all pass 4.5:1): internship `#14532d` on `#ddefe2` 7.60:1;
scholarship `#0e3b24` on `#cfe7d4` 9.60:1; fellowship `#3c5426` on `#e6edda`
7.03:1; graduate-trainee `#17573a` on `#d9ecdd` 6.91:1; job `#37473c` on
`#e3e8e3` 7.95:1; senior `#455a64` on `#eceff1` 6.27:1. Muse button
`#26356e` on `#eef2ff` 10.34:1. Deadline chip `--deep` on `#edf6ee` 11.39:1.

Header text sits on the `--deep-2` to `--blue` gradient. Worst case is the
`--blue` end: `--on-dark` 5.07:1; the "last updated" line at 0.96 opacity
blends to about 4.81:1 there and higher across the rest of the gradient.

Every colour and the font stack live in the `:root` token block (54 tokens
added by the sloplint rule-48 pass); component rules reference tokens only.
Icons are inline SVG symbols (sprite in each page shell, `stroke:
currentColor`), replacing the earlier emoji icons.

Focus indicator: 3px solid `--teal-dark` with 2px offset (8.25:1 to 9.11:1
against light surfaces). Inputs add a `--teal-dark` border plus a soft ring;
the outline is never removed.

## Type scale

Font: Inter (400, 600, 700, 800) with system fallbacks, `display=swap`.
Base 16px, line-height 1.55. Headings use `text-wrap: balance`; body text
uses `text-wrap: pretty`. Counts, dates and scores use
`font-variant-numeric: tabular-nums` (`.listing-count`, `.last-updated`,
`.due-chip`, `.type-count`, `.cat-count`, `.badge.score`, `.save-state`).

| Role | Size | Weight | Notes |
|---|---|---|---|
| h1 (page) | clamp(1.5rem, 3.4vw, 2rem) | 800 | letter-spacing -0.01em |
| h2 (section) | 1.32rem (1.22rem under 760px) | 700 | `--deep`, trailing rule |
| Type heading | 1.45rem | 700 | category bands |
| Card title h3 | 1.14rem | 700 | line-height 1.32 |
| Tracker title h3 | 1.05rem | 700 | |
| Body | 1rem | 400 | |
| Card summary | 0.96rem | 400 | |
| Meta / facts | 0.90 to 0.94rem | 400/600 | `--muted`, strong parts `--ink` |
| Badges / chips | 0.78 to 0.90rem | 700 | pill shapes |
| Eyebrow | 0.78rem | 700 | uppercase, letter-spacing 0.1em |
| Control labels | 0.85rem | 700 | `--deep` |

## Spacing scale

Rem-based, 4px root steps in practice: 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6,
0.7, 0.85, 0.9, 1.0, 1.1, 1.15, 1.25, 1.4, 1.6, 1.7, 1.8, 2.4. Page gutter:
`.wrap` max-width 1080px, padding 0 1rem. Card grid gap 1.1rem. Interactive
neighbours sit at least 0.5rem (8px) apart.

## Radii

Concentric rule: nested radii shrink as surfaces nest inward (inner radius
is the outer radius minus the inset between the two edges, floored at a
small value so inner blocks keep a soft corner).

| Surface | Radius |
|---|---|
| Cards, controls panel, vault blocks, privacy notes, empty state | 16px (`--radius`) |
| Modal card | 18px |
| Inputs, selects, buttons, bookmark button | 10px (`--radius-sm`) |
| Organisation avatar | 12px (inside 16px card) |
| Facts panel inside card | 9px |
| Pack block inside modal | 12px |
| Pack text inside pack block | 8px |
| Entry card inside vault block | 12px |
| Vault inputs | 9px |
| Chips, badges, category pills, nav pills | 999px |

## Shadows

Layered, low-opacity, tinted with the deep green. Elevation comes from
shadow first; borders stay 1px hairlines.

- `--shadow-sm`: `0 1px 2px rgba(14, 59, 36, .05)` (cards at rest, panels)
- `--shadow-lg`: `0 4px 10px rgba(14, 59, 36, .07), 0 14px 28px rgba(14, 59, 36, .09)` (card hover, modal)

## Motion

- Buttons and pressable pills: `transform .18s ease-out, opacity .18s
  ease-out`; press feedback `scale(0.97)`. Transitions animate transform and
  opacity only.
- Cards: `transform .2s ease-out, opacity .2s ease-out`; entry animation
  `card-in .24s` (opacity + 7px rise, staggered by `--d`, capped 270ms).
- Modal entry: `pack-in .18s`. Count pulse: `.25s` opacity.
- `--ease: cubic-bezier(.2, .7, .3, 1)` for keyframe animations.
- `prefers-reduced-motion: reduce` removes all transitions and animations,
  restores instant scrolling, and neutralises hover/press transforms. The
  category-chip scroll uses `behavior: "auto"` under reduced motion.

## Breakpoints

One breakpoint plus fluid layout:

- Card grid: `repeat(auto-fill, minmax(min(320px, 100%), 1fr))`, so cards
  never force horizontal scroll at 320px.
- `max-width: 760px`: single-column controls with a Filters toggle, nav
  links scroll horizontally inside the bar, single-column cards and vault
  grid, tighter modal padding.
- `html, body { overflow-x: clip }` as a backstop; verified no page-level
  horizontal scroll at 320, 390, 768, 1024 and 1440px.

Touch targets: interactive controls are at least 44px tall (inputs, selects,
buttons, chips, nav links, bookmark 44x44, modal close 44x44, tracker steps,
small buttons). Inline text links inside sentences keep normal text sizing.

Sticky bars: the category nav sticks below the top nav, offset by
`--topnav-h`, which `app.js` measures from the rendered top nav on load and
resize (57px fallback). Type-group anchors use the same offset in
`scroll-margin-top`.

## Site rules that must not break

- Guard every optional element before wiring it; a missing element must
  never stop the page starting.
- Fresh `?v=` stamp on every stylesheet and script URL in both page shells
  on every deploy.
- `[hidden] { display: none !important; }` stays: JS hides elements via the
  `hidden` property and class `display` rules must never override it.
- Data file shapes are fixed (`data/opportunities.json` is a bare array of
  listing objects; `data/last_update.json` carries `updated_at`).
- Modals stay hidden on load; opening moves focus to the close button, Tab
  is trapped inside, Esc closes, and focus returns to the opener.

## Floor checklist (audit of 10 Dec 2026, stamp 20261210b)

| Floor item | Before | After |
|---|---|---|
| Body text contrast at least 4.5:1 | FAIL: amber saved text 3.64:1; header "last updated" about 4.35:1 at the gradient end | PASS: `--amber-text` 5.91:1; header line 0.96 opacity, about 5.09:1 worst case |
| Large text / UI contrast at least 3:1 | FAIL: form-control borders 1.33:1; focus outline 3.02:1 on page bg | PASS: `--line-strong` 4.70:1; focus outline `--teal-dark` 8.25:1+ |
| Visible keyboard focus, no bare `outline: none` | FAIL: input `:focus` rules removed the outline (computed `none`) | PASS: 3px `--teal-dark` outline on `:focus-visible` and input focus |
| Full keyboard operability (filters, search, modal) | PARTIAL: modal had Esc and initial focus but no Tab trap and no focus return | PASS: trap, Esc, click-outside, focus returns to opener; filters and search are native controls |
| `prefers-reduced-motion` | PARTIAL: CSS covered, JS smooth scroll did not | PASS: CSS neutralises motion; JS scroll switches to instant |
| No horizontal scroll 320 to 428px | PASS (verified 320/390) | PASS (re-verified) |
| Touch targets 44px, 8px spacing | PARTIAL: bookmark 42px desktop, modal close 40px, small buttons 38px, tracker steps 40px, story select 38px, nav gap 4.8px | PASS: all raised to 44px; nav and tracker gaps 8px |
| Semantic HTML: one h1, landmarks, alt text, labels | PASS with one nit: two `<label for>` pointed at buttons | PASS: those are now styled spans; buttons carry their own text |
| Media dimensions prevent layout shift | PASS: no raster images; avatar fixed 42x42 | PASS: avatar also `aspect-ratio: 1`; `img, video` guard added |
| `text-wrap: balance` / `pretty` | FAIL: absent | PASS |
| Tabular numerals on counts and dates | FAIL: absent | PASS |
| Press feedback `scale(0.97)`, 150 to 250ms ease-out, transform/opacity only | PARTIAL: scale(0.98), transitions also animated colours and shadows | PASS |
| Concentric nested radii | PASS in spirit (radii already shrink inward) | PASS: facts 9px, pack text 8px, rule documented |
| Layered low-opacity shadows over heavy borders | PASS | PASS (unchanged) |
| SEO: unique title/description per page | PASS | PASS |
| SEO: Open Graph + Twitter cards | FAIL: absent | PASS: both pages, shared `og.png` (1200x630) |
| SEO: canonical URLs | FAIL: absent | PASS |
| SEO: `robots.txt` + `sitemap.xml` | FAIL: absent | PASS |
| SEO: JSON-LD WebSite on index | FAIL: absent | PASS |
| Favicon | FAIL: none (browser 404) | PASS: `favicon.svg` |
| Optional-element wiring guards | PARTIAL: core search/filter listeners and several vault lookups were unguarded | PASS: guarded throughout both scripts |

## Sloplint pass (Hallmark, 10 Dec 2026)

`sloplint.mjs --tier floor` before fixes: index 164 FAIL (rule 7a pure
`#fff` x31, rule 48 literals outside tokens x109, rule 30a emoji icons x20,
rule 20 missing stamp, rule 54 eyebrow, rule 56 double sticky `top: 0`,
rule 67 tracked uppercase label), vault 148 FAIL. After fixes: **0 FAIL on
both pages**, at floor tier and at full tier.

How each rule was settled:

- 7a: tint applied, no overrule. Pure `#fff` backgrounds became `--card`
  (`#fbfdfb`) and text on dark green became `--on-dark` (`#f4faf5`). Every
  affected contrast pair was re-measured and still passes (see the colour
  table); the visual difference is a faint green warmth.
- 48: all 109 literals lifted into `:root` tokens (54 new tokens including
  `--font-sans`); component rules now reference `var()` only.
- 30a: emoji icons replaced with inline SVG symbols (24x24, stroke
  `currentColor`) in HTML and in both scripts' templates.
- 20: Hallmark stamp comment is line 1 of `styles.css`.
- 54 and 67: the eyebrow line above each h1 was cut; the h1 and tagline
  already state the field, and the tracked uppercase label style went with
  it.
- 56: category nav offset by `--topnav-h` (measured in JS) so the two
  sticky bars stack instead of overlapping.

Deliberate overrules (3 WARN at full tier, recorded here with reasons):

- Rule 3 side stripes: `.privacy-note` keeps its 5px left stripe (it marks
  the privacy callout) and `.type-heading` keeps its 6px left stripe (the
  stripe colour is the category colour code visitors use to tell sections
  apart). Both are functional wayfinding, not decoration.
- Rule 58 hero paragraph length: the 32-word tagline stays because it
  carries scope facts a shorter line would drop (recent graduates, 30+
  sources, daily checks, fit scoring).

## Motion layer (2026-12-11)

Added from the motion-websites skill at Iskeel's instruction. Header: cursor
spotlight glow plus 48px parallax grid on a JS-injected .header-fx overlay,
smoothed at 0.08 per frame, fine-pointer only. Cards: scroll-reveal via
IntersectionObserver, .pre to .in with a spring ease
(cubic-bezier(.34,1.4,.64,1), 0.45s) and the existing --d stagger; hidden
state scoped under html.js-motion so no-JS and reduced-motion visitors see
everything. Section heading rules grow from the left on reveal. Listing
count counts up once on first load. Card hover carries a cursor-following
radial glow (hover:hover and pointer:fine only). Asset stamp 20261211a.
Verified: sloplint 0 FAIL, desktop reveal and filter re-render checked,
reduced-motion mobile shows all cards with no overlay and no overflow.

## Bold hero (2026-12-11, replaces the subtle header treatment)

At Iskeel's correction the motion went to the tutorial's wavelength with
nature and schematics instead of a human face: a full-viewport aerial river
valley with a cursor spotlight revealing an aligned flood-model layer
(inundation tint, contours, gauge markers, flow arrows), giant Archivo
Black display type, a marquee, and a scroll-scrubbed catchment clip that
pushes in while the flood layer fades over the terrain. Assets in assets/
(river.jpg, river-flood.jpg, river-scrub.mp4, generated for this site).
Mobile gets the static hero with top shade; reduced-motion hides the reveal
and gives the clip controls. Stamp 20261211b. Verified: sloplint 0 FAIL,
reveal and scrub (videoTime 5.84 at full scroll) checked in a range-capable
local server, search and filters intact, mobile overflow 0. Note: scrub
seeking needs HTTP range support, which GitHub Pages provides; a plain
python http.server stalls seeks.

## Page split (2026-12-11)

At Iskeel's instruction the single page became three: index.html is the
landing alone (bold hero, marquee, footer, CTAs onward), board.html carries
the full opportunities board with a compact .page-header, and flood.html
carries the scroll-scrubbed catchment clip plus a "Reading the layer"
explainer (.flood-grid cards). landing.js owns the hero reveal, marquee and
live count; flood.js owns the scrub with a controls fallback under reduced
motion. Nav on every page: Opportunities, Flood layer, Saved Opportunities,
Application Vault, About. Stamp 20261211f.
