# Design System: Water & Environmental Engineering Opportunities Board

Current as of 11 Dec 2026, stamp `20261211h`. This file describes the site
as it exists now: four pages (landing, board, flood, vault) sharing one
stylesheet. It was re-issued on 11 Dec 2026 after an Elephant-Goldfish
review found the previous version carried two contradictory systems (the
10 Dec single-page tables plus 11 Dec appendices that never updated them).
The 10 Dec audit history is preserved in the dated sections at the end;
everything above those sections is the current normative system. When a
token or rule changes in `styles.css`, update this file in the same deploy.

## Pages and landmarks

| Page | File | h1 treatment | Script |
|---|---|---|---|
| Landing | `index.html` | `.hero h1` display | `landing.js` |
| Board | `board.html` | `.page-header h1` display | `app.js` |
| Flood layer | `flood.html` | `.page-header h1` display | `flood.js` |
| Vault | `vault.html` | `.site-header h1` (legacy compact) | `vault.js` |

Every page has one h1, a skip link, `nav.topnav`, a `<main>` landmark and
`footer.site-footer`. Nav on every page: Opportunities (`board.html`),
Flood layer (`flood.html`), Saved Opportunities, Application Vault
(`vault.html`), About (`board.html#about`). Each page carries its own
title, description, canonical, Open Graph and Twitter cards; `robots.txt`,
`sitemap.xml`, `favicon.svg` and `og.png` (1200x630) are shared. JSON-LD
WebSite sits on the landing page.

## Colour tokens

Forest green palette on a pale green-grey page. Contrast ratios are WCAG
2.x relative-luminance ratios. Floors: body text 4.5:1, large text and
essential UI boundaries 3:1. "Essential" means a boundary a visitor must
perceive to operate a control (form fields, toggles, buttons); card edges
and dividers are decorative because cards also separate by shadow and
spacing, so `--line` is exempt and must never be used as a control border.

### Core tokens

| Token | Value | Used for | Contrast (key pairs) |
|---|---|---|---|
| `--deep` | `#0e3b24` | Headings, header gradient, brand | 12.30:1 on `--card`; `--on-dark` on it 11.88:1 |
| `--deep-2` | `#082a19` | Header gradient start, hero headline ink and stroke | `--on-dark` on it 14.64:1; 14.23:1 on `--bg` |
| `--blue` | `#1c7a44` | Links, header gradient end. Name kept from v1; the value is green | 5.25:1 on `--card`; 4.92:1 on `--bg`; `--on-dark` on it 5.07:1 |
| `--teal` | `#35a06a` | Accents, hover borders | 3.22:1 on `--card` (UI only, never body text) |
| `--teal-dark` | `#14532d` | Primary buttons, focus outlines, active states | 8.91:1 on `--card`; `--on-dark` on it 8.61:1 |
| `--bg` | `#f3f6f3` | Page background | `--ink` on it 14.58:1 |
| `--card` | `#fbfdfb` | Card and panel background (pure `#fff` retired 10 Dec) | `--ink` on it 15.53:1 |
| `--on-dark` | `#f4faf5` | Text on dark green | 8.61:1 on `--teal-dark`; 5.07:1 on `--blue`; 11.88:1 on `--deep` |
| `--ink` | `#1c2420` | Body text | 15.53:1 on `--card`; 14.58:1 on `--bg` |
| `--muted` | `#52645a` | Secondary text, meta lines | 6.17:1 on `--card`; 5.79:1 on `--bg`; 5.95:1 on `--facts-bg` |
| `--line` | `#d8e2d9` | Decorative hairlines only, never control borders | 1.33:1 on white, decorative exemption above |
| `--line-strong` | `#5f7a68` | All control borders (inputs, toggles, small buttons) | 4.70:1 on white; 4.60:1 on `--card` |
| `--amber` | `#b7791f` | Bookmark/saved borders and icon accents | 3.64:1 on white (UI only) |
| `--amber-text` | `#8a5a12` | Amber when it is text | 5.91:1 on white; 5.48:1 on `--saved-bg` |
| `--red` | `#b3261e` | Urgent deadlines, danger buttons | 6.54:1 on white; 5.72:1 on `--urgent-bg` |
| `--focus-ring` | `rgba(20, 83, 45, .22)` | 3px soft ring on focused inputs, always with the outline | decorative supplement, outline carries the floor |
| `--modal-scrim` | `rgba(8, 42, 25, .55)` | Modal backdrop | n/a |

Dark-surface text on `.page-header` and `.site-header` sits on the
`--deep-2` to `--blue` gradient. Worst case is the `--blue` end:
`--on-dark` 5.07:1; `.last-updated` at 0.96 opacity blends to 4.81:1
there; `.tagline` at 0.95 opacity is 4.75:1; `.header-link:hover` at 0.95
opacity plus a 2px underline is 4.75:1 (raised from 0.85 on 11 Dec, which
was 4.15:1 and below the floor).

### Hero tokens (landing)

| Token | Value | Used for |
|---|---|---|
| `--hero-river` | `#0b6fae` | OPPORTUNITY line fill. Deepened 11 Dec (taste patch) from `#19b5e6`: fill is 4.95:1 on `--bg` and about 3.07:1 against mid-tone photo ground, clearing the 3:1 large-text floor on fill alone; the line also carries a 2px `--deep-2` stroke (3px under 720px, `paint-order: stroke fill`) and a deep shadow. Still never use it for unstroked small text |
| `--hero-gold` | `#ffb020` | Retired hero colour, kept in `:root` only; do not use |
| `--hero-gold-shadow` | `rgba(8, 42, 25, .55)` | Hero headline shadow (name predates the river-blue choice) |
| `--hero-shade-88/55/0` | `rgba(243, 246, 243, .88/.55/0)` | Shade gradient over the photo so `--ink` tagline and `--deep` meta text keep body contrast; stops at 0/38/66% desktop, 0/70/100% mobile |
| `--hero-card` | `rgba(251, 253, 251, .92)` | Ghost CTA and hint pill background over the photo |

### Badge, type and status tokens

Badges (text on tint, all pass 4.5:1): internship `--teal-dark` on
`--badge-green-bg #ddefe2` 7.60:1; scholarship `--deep` on
`--badge-scholar-bg #cfe7d4` 9.60:1; fellowship `--badge-fellow-ink
#3c5426` on `--badge-fellow-bg #e6edda` 7.03:1; graduate-trainee
`--badge-trainee-ink #17573a` on `--badge-trainee-bg #d9ecdd` 6.91:1; job
`--badge-job-ink #37473c` on `--badge-job-bg #e3e8e3` 7.95:1; senior
`--badge-senior-ink #455a64` on `--badge-senior-bg #eceff1` 6.27:1. Muse
button `--muse-ink #26356e` on `--muse-bg #eef2ff` 10.34:1. Deadline chip
`--deep` on `--wash #edf6ee` 11.39:1.

Type-heading stripes (6px left stripe plus tinted band; the heading text
itself is `--deep` on `--type-heading-bg #f2f7f2` at 11.6:1, so the stripe
is a redundant colour code, never the only signal; each stripe still
clears the 3:1 UI floor on its band): internship `--type-internship
#43a047` 3.05:1; scholarship `--type-scholarship #7b5ea7` on
`--type-scholarship-bg #f3effa` 4.63:1; fellowship `--type-fellowship
#00897b` on `--type-fellowship-bg #e9f5f3` 3.87:1; graduate-trainee
`--type-trainee #b45f06` on `--type-trainee-bg #fdf3e7` 4.18:1 (darkened
11 Dec from `#ef8f2c`, which was 2.22:1); job `--type-job #546e7a` on
`--type-job-bg #eff3f5` 4.84:1; course `--type-course #4456a8` on
`--type-course-bg #edf0fa` 5.87:1.

Tracker statuses: `--status-1-ink #4a5d23` on `--status-1-bg #eef3e2`
6.44:1; `--ink` on `--status-3-bg #bfe0cc` 11.15:1.

Remaining tokens are surfaces and washes with no text of their own:
`--wash-nav`, `--wash-cat`, `--facts-bg`, `--avatar-bg`, `--avatar-line`,
`--chip-line`, `--urgent-line`, `--badge-bg`, `--badge-line`,
`--saved-bg`, `--danger-hover-bg`, `--muse-line`, `--muse-hover-bg`,
`--card-hover-line`, `--entry-line`, `--code-bg`, `--spot`,
`--glow-teal-10`, `--selection-bg`, `--best-tint`, `--header-glow`,
`--header-grid`. Text placed on any of them must be re-measured before
shipping.

Every colour and both font stacks live in the `:root` block; component
rules reference tokens for colour (radii, spacing and timings remain
literals, which is fine and not a sloplint violation). Icons are inline
SVG symbols (sprite in each page shell, `currentColor`; most paths stroke,
a few filled shapes use `fill="currentColor" stroke="none"`).

Focus indicator: `:focus-visible` gets 3px solid `--teal-dark` with 2px
offset. Inputs, selects and textareas on focus get a `--teal-dark`
border, `box-shadow: 0 0 0 3px var(--focus-ring)`, and the same 3px
outline at 1px offset. The outline is never removed anywhere.

## Type scale

Fonts: Inter (400, 600, 700, 800) via `--font-sans` for everything except
display headings, which use `--font-display` (Archivo Black, then Archivo,
then Inter). Base 16px, line-height 1.55. Headings `text-wrap: balance`;
body `text-wrap: pretty`. Counts, dates and scores use tabular numerals
(`.listing-count`, `.last-updated`, `.due-chip`, `.type-count`,
`.cat-count`, `.badge.score`, `.save-state`).

| Role | Size | Weight | Notes |
|---|---|---|---|
| Hero h1 (landing) | clamp(52px, 9.5vw, 132px), 11.5vw under 720px | display | uppercase, line-height 1.0, max-width 10ch desktop |
| Page h1 (board, flood) | clamp(34px, 5.5vw, 64px) | display | uppercase, line-height 1.05 |
| Section display h2 (scrub, flood explainer) | clamp(34px, 5.5vw, 64px) | display | no trailing rule |
| Vault h1 (legacy `.site-header`) | clamp(1.5rem, 3.4vw, 2rem) | 800 | letter-spacing -0.01em |
| h2 (board sections) | 1.32rem (1.22rem under 760px) | 700 | `--deep`, trailing rule that grows on reveal |
| Type heading | 1.45rem | 700 | category bands |
| Card title h3 | 1.14rem | 700 | line-height 1.32 |
| Flood card h3 | 1.15rem | 700 | |
| Tracker title h3 | 1.05rem | 700 | |
| Hero tagline | clamp(17px, 2.2vw, 21px) | 400 | `--ink`, max-width 520px |
| Body | 1rem | 400 | |
| Card summary | 0.96rem | 400 | |
| Meta / facts | 0.90 to 0.94rem | 400/600 | `--muted`, strong parts `--ink` |
| Marquee | 20px | display | uppercase |
| Hero hint pill | 14px | 700 | desktop only, hidden under 720px |
| Badges / chips | 0.78 to 0.90rem | 700 | pill shapes |
| Control labels | 0.85rem | 700 | `--deep` |

There is no eyebrow role; it was cut on 10 Dec and the class does not
exist.

## Spacing

Board and vault use rem spacing. The values in use cluster on a rough
0.05rem grain (0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.62, 0.7, 0.72, 0.78,
0.85, 0.88, 0.9, 0.95, 0.98, 1.0, 1.1, 1.15, 1.25, 1.4, 1.6, 1.7, 1.8, 2.2,
2.4); there are no spacing tokens, so treat the list as the house grain,
not an enforced scale. Roles that matter: card padding 1.1rem/1.15rem,
card grid gap 1.1rem, section margins 1.6 to 1.8rem, control gaps 0.5 to
0.85rem, interactive neighbours at least 0.5rem apart. Page gutter: `.wrap`
max-width 1080px, padding 0 1rem.

Hero and flood layers use px spacing on a wider measure: `.hero-copy`
max-width 1280px, padding 120px 24px 80px (112px top under 720px); marquee
padding 16px 0, track gap 48px; scrub section padding 80px 0 24px; flood
explainer padding 56px 0 72px (40px/56px under 720px), flood grid gap
16px, flood card padding 20px; page-header padding 2.2rem 0 2rem (1.6rem/
1.4rem under 720px).

## Radii

Nested surfaces shrink inward. The working rule is a fixed ladder, not a
computed subtraction (the old "outer minus inset" formula never produced
the table; the ladder below is the rule):

| Surface | Radius |
|---|---|
| Cards, controls panel, vault blocks, privacy notes, empty state, flood cards, scrub video | 16px (`--radius`) |
| Modal card | 18px |
| Organisation avatar, pack block, entry card, footer contact | 12px |
| Inputs, selects, buttons, bookmark button, type heading | 10px (`--radius-sm`) |
| Facts panel, vault inputs | 9px |
| Pack text | 8px |
| Story-switch select | 6px |
| Inline code | 5px |
| h2 trailing rule | 2px |
| Chips, badges, pills, nav pills, hero CTAs, hint pill, meter | 999px |

New nested surface: pick the next ladder step below its parent, minimum
5px. Never 99px; pills are 999px.

## Shadows

Layered, low-opacity, tinted with the deep green. Elevation comes from
shadow first; borders stay 1px hairlines.

- `--shadow-sm`: `0 1px 2px rgba(14, 59, 36, .05)` (cards at rest, panels)
- `--shadow-lg`: `0 4px 10px rgba(14, 59, 36, .07), 0 14px 28px rgba(14, 59, 36, .09)` (card hover, modal, scrub video)

Card hover changes `box-shadow` and `border-color` instantly while the
lift animates; that snap is intended (transitions animate transform and
opacity only).

## Motion

Easings: `--ease: cubic-bezier(.2, .7, .3, 1)` and
`--ease-spring: cubic-bezier(.34, 1.4, .64, 1)`.

- Buttons and pressable pills: `transform .18s ease-out, opacity .18s
  ease-out`; press feedback `scale(0.97)`. `.btn-hero` uses `--ease`.
- Cards: base transition `transform .2s ease-out, opacity .2s ease-out`;
  hover lifts 2px. Scroll reveal (motion layer): under `html.js-motion`,
  `.card.pre` starts at opacity 0, translateY(16px) scale(.985), and
  `.card.in` transitions opacity .45s `--ease` and transform .45s
  `--ease-spring`, delayed by `--d` which `app.js` sets to
  `min(index * 45, 270)` ms. There is no `card-in` keyframe; the reveal
  transition is the entry animation. Cards only get `.pre` when JS motion
  is active, so no-JS and reduced-motion visitors see everything.
- h2 trailing rule grows from scaleX(0) to 1 over .6s `--ease` with a .1s
  delay when the heading reveals.
- Card cursor glow: radial gradient 260px at `--mx/--my`, opacity .25s,
  only under `(hover: hover) and (pointer: fine)`.
- Modal entry: `pack-in .18s`. Count pulse: `.25s` opacity.
- Marquee: 26s linear infinite, translateX 0 to -50%; `landing.js` builds
  the track from seven words (Internships, Scholarships, Fellowships,
  Graduate trainee, Jobs, Free courses, Checked daily) repeated four times
  so the -50% loop is seamless; pauses on hover and focus-within; the
  strip is `aria-hidden`.
- Listing count-up: 750ms, runs once when data lands.
- `prefers-reduced-motion: reduce` kills all transitions and animations,
  restores instant scrolling, hides the hero reveal layer, un-stickies the
  scrub, and neutralises hover/press transforms including `.btn-hero`
  (added 11 Dec). JS checks the same query before arming reveals, the
  spotlight or the scrub, and the scrub video gains native controls.

### Hero reveal (landing)

Two aligned images (`assets/river.jpg` 2048x1152 base,
`assets/river-flood.jpg` 2096x1184 flood-model layer) stack with
`object-fit: cover`, `object-position: 68% 40%` (72% 30% under 720px).
`landing.js` draws a radial-gradient mask on a canvas each frame: radius
320px, stops 0 and 0.4 at alpha 1, 0.6 at 0.75, 0.75 at 0.4, 0.88 at 0.12,
1 at 0. Cursor position is smoothed toward the target at 0.09 per frame.
The reveal layer starts at opacity 0 under `.js-motion` and only arms
after the first valid frame, so it never flashes fully visible. Fine
pointer and no reduced motion only; touch and reduced-motion visitors get
the static base image with the shade.

### Scrub (flood page)

`.scrub-wrap` is 240vh tall; `.scrub-sticky` sticks at
`calc(var(--topnav-h, 57px) + 16px)`. `flood.js` maps scroll progress
through the wrap (clamped 0 to 1) to `video.currentTime = progress *
duration` and fills `.meter i` to the same percentage. The clip
(`assets/river-scrub.mp4`, 6s) pushes in while the flood layer fades over
the terrain. Seeking needs HTTP range support, which GitHub Pages
provides; a plain `python3 -m http.server` stalls seeks, so test scrub
pages against a range-capable server. Under 720px or reduced motion the
wrap collapses to auto height, the sticky releases, and the video gets
controls.

## Breakpoints and sticky bars

Two width breakpoints plus fluid layout:

- Card grid: `repeat(auto-fill, minmax(min(320px, 100%), 1fr))`, so cards
  never force horizontal scroll at 320px.
- `max-width: 760px` (board and vault): single-column controls with a
  Filters toggle, nav links scroll horizontally inside the bar,
  single-column cards and vault grid, tighter modal padding, h2 1.22rem.
- `max-width: 720px` (hero, page-header, flood): hero headline 11.5vw with
  no max-width, image anchor 72% 30%, vertical shade, copy top-aligned
  with 112px top padding, hint pill hidden, scrub un-stuck, flood grid
  single column.
- `(hover: hover) and (pointer: fine)`: card cursor glow.
- `html, body { overflow-x: clip }` as a backstop; verified no page-level
  horizontal scroll at 320, 390, 768, 1024 and 1440px.

Touch targets: interactive controls are at least 44px tall (inputs,
selects, buttons, chips, nav links, bookmark 44x44, modal close 44x44,
tracker steps, small buttons, hero CTAs 52px). One approved exception:
the vault's Muse toggle checkbox renders 20x20px inside a full-width
clickable label row that meets the target; the label is the target.
Inline text links inside sentences keep normal text sizing.

Sticky bars: `.topnav` sticks at top 0. The category nav sticks below it,
offset by `--topnav-h`. Every page's script measures the rendered top nav
on load and resize and sets `--topnav-h` (`app.js` on the board;
`landing.js` and `flood.js` carry the same guarded snippet since 11 Dec).
Fallback is 57px everywhere. The vault page has no offset sticky bar, so
`vault.js` does not set it. Type-group
anchors use `scroll-margin-top: calc(var(--topnav-h, 57px) + 64px)`; the
extra 64px is the category nav's height, so anchored sections land below
both sticky bars, not under them.

## Data contracts

`data/opportunities.json` is a bare JSON array of listing objects. Fields
(all present on every item except `deadline`, which may be null):

| Field | Type | Meaning |
|---|---|---|
| `id` | string | slug, unique, stable across updates |
| `title` | string | listing title |
| `organization` | string | employer or funder |
| `type` | string | one of internship, scholarship, fellowship, graduate-trainee, job, course, senior |
| `location` | string | city, country as printed on the card |
| `region` | string | filter region (Africa, Europe, Global, and so on) |
| `eligibility` | string | who can apply, plain text |
| `deadline` | string or null | ISO date `YYYY-MM-DD`, null when rolling |
| `url` | string | official application or advert link |
| `source` | string | where the listing was verified |
| `funding` | string | pay or funding terms, plain text |
| `experience` | string | experience level wording |
| `summary` | string | one or two sentence card summary |
| `tags` | string array | filter and search tags |
| `score` | int | fit score, sort order only, no cutoff |
| `verified_date` | string | ISO date the listing was last verified |
| `manual` | bool | true when added by a sweep run rather than the daily updater |

`data/last_update.json` carries `updated_at` (ISO timestamp) and drives
the "Last updated" line and the listing count on the landing and board
pages. The daily updater retires expired listings, so the live count
moves; pages always read the live files, never a hardcoded number.

Card rendering (`app.js`): title, organisation avatar (initials), type
badge, deadline chip (urgent styling at 7 days or fewer; the deadline filter offers a 14-day window), score badge, summary,
facts panel (location, funding, experience), eligibility, tags, source and
verified date, Apply link, bookmark toggle, and the tracker control.
Filters: free-text search, type chips with counts, region, funding,
experience, deadline window, saved-only toggle, sort. Bookmarks and
tracker state persist in `localStorage`. The detail modal carries the full
listing, the Apply-with-Muse pack, focus trap, Esc close, click-outside
close, and focus return to the opener.

## Site rules that must not break

- Guard every optional element before wiring it; a missing element must
  never stop the page starting.
- Fresh `?v=` stamp on every stylesheet and script URL in all four page
  shells on every deploy.
- `[hidden] { display: none !important; }` stays: JS hides elements via
  the `hidden` property and class `display` rules must never override it.
- Data shapes above are fixed; verify the top-level JSON shape before
  pushing data, and render-check the page after deploy (a read-back check
  is not a render check).
- Modals stay hidden on load; opening moves focus to the close button,
  Tab is trapped inside, Esc closes, focus returns to the opener.
- Colour literals live in `:root` only. New text on a tint gets its
  contrast measured before shipping.
- Run sloplint (floor tier) and the unslop advisory checker before
  deploys; both must stay clean or carry a recorded overrule below.

## Floor checklist (re-audited 11 Dec 2026, stamp 20261211h)

| Floor item | State |
|---|---|
| Body text contrast at least 4.5:1 | PASS: core pairs in the tables; header hover raised to 4.75:1 on 11 Dec; hero text sits on the shade gradient, worst case `--ink` over shade-55 blends above 7:1 |
| Large text / UI contrast at least 3:1 | PASS: control borders `--line-strong` 4.60:1+ (the three toggle buttons moved off `--line` on 11 Dec); type stripes all 3.05:1+ after the trainee darkening; hero river line legible via stroke, documented above |
| Visible keyboard focus, no bare `outline: none` | PASS: 3px `--teal-dark` outline; inputs add border plus ring |
| Full keyboard operability | PASS: native controls; modal trap, Esc, focus return; skip links on all pages |
| `prefers-reduced-motion` | PASS: CSS kills motion and neutralises press transforms incl. hero CTAs; JS gates reveals, spotlight and scrub; scrub video gets controls |
| No horizontal scroll 320 to 428px | PASS: verified 320/390/768/1024/1440 after the split |
| Touch targets 44px, 8px spacing | PASS with the one documented vault checkbox exception (label is the target); brand link raised to 44px 11 Dec |
| Semantic HTML | PASS: one h1, nav/main/footer landmarks on all four pages (landing gained `<main>` on 11 Dec), labels on controls |
| Media dimensions prevent layout shift | PASS: hero images are absolutely positioned cover layers; avatar fixed 42x42 with aspect-ratio; `img, video` guard |
| `text-wrap: balance` / `pretty` | PASS |
| Tabular numerals on counts and dates | PASS |
| Press feedback `scale(0.97)`, 150 to 250ms ease-out, transform/opacity only | PASS |
| Concentric nested radii | PASS: ladder documented above |
| Layered low-opacity shadows | PASS |
| SEO per page | PASS: unique title/description, canonical, OG + Twitter, robots, sitemap (all four pages), JSON-LD on landing, favicon |

## Sloplint and unslop passes

Sloplint (Hallmark) floor tier: 0 FAIL on all pages (10 Dec pass, re-run
clean after the 11 Dec split and again at stamp 20261211g). Rule glosses
for maintainers without the Hallmark rulebook: 7a pure `#fff` backgrounds;
48 colour literals outside `:root`; 30a emoji used as icons; 20 missing
Hallmark stamp comment (line 1 of `styles.css`); 54 eyebrow labels; 56
double sticky bars at `top: 0`; 67 tracked uppercase micro-labels; 3 side
stripes; 58 hero paragraph length. Re-run with
`node ~/workspace/custom-skills/hallmark/scripts/sloplint.mjs --tier floor`
against each HTML file.

Deliberate overrules, recorded with reasons:

- Rule 3 side stripes: `.privacy-note` keeps its 5px left stripe (marks
  the privacy callout) and `.type-heading` keeps its 6px left stripe (the
  category colour code, always paired with the heading text). Functional
  wayfinding, not decoration.
- Rule 58 hero paragraph length: the 32-word tagline stays because it
  carries scope facts a shorter line would drop (recent graduates, 30+
  sources, daily checks, fit scoring).

Unslop advisory checker (`~/workspace/custom-skills/unslop/scripts/
unslop-check.mjs`, copy-level signs sloplint does not gate): Water site
clean, 0 findings, 11 Dec 2026.

## Dated history

### Design-floor audit (10 Dec 2026, stamp 20261210b)

Sloplint before fixes: index 164 FAIL (rule 7a pure `#fff` x31, rule 48
literals x109, rule 30a emoji icons x20, rule 20 stamp, rule 54 eyebrow,
rule 56 double sticky, rule 67 tracked label), vault 148 FAIL. Fixes:
amber text 3.64:1 to 5.91:1 (`--amber-text`), form borders 1.33:1 to
4.70:1 (`--line-strong`), focus outline to 8.25:1+, modal Tab trap and
focus return, reduced-motion JS scroll instant, all touch targets to
44px, `#fff` tinted to `--card`/`--on-dark` with pairs re-measured, 54
tokens lifted into `:root`, emoji icons replaced with inline SVG, eyebrow
cut, category nav offset by measured `--topnav-h`, SEO pass (OG, Twitter,
canonical, robots, sitemap, JSON-LD, favicon). Result: 0 FAIL both pages
at floor and full tier; 67 listings rendering; live-verified.

### Motion layer (11 Dec 2026, stamp 20261211a, superseded same day)

Subtle treatment: header spotlight glow plus 48px parallax grid on a
JS-injected `.header-fx` overlay (still in the CSS for `.site-header`,
used by the vault page), scroll-reveal cards, count-up, card cursor glow.
Iskeel rejected it as off-wavelength; the bold hero replaced it on the
landing. The card reveal, count-up and cursor glow survive on the board.

### Bold hero (11 Dec 2026, stamps 20261211b to 20261211e)

Full-viewport aerial river valley, cursor spotlight revealing the aligned
flood-model layer, Archivo Black display type, marquee, scroll-scrubbed
catchment clip. Hero word colour went green to gold (`20261211c`) to
bright river blue (`20261211e`) at Iskeel's word; `--hero-gold` remains in
`:root` unused. Verified: sloplint 0 FAIL, reveal and scrub checked in a
range-capable local server (videoTime 5.84 at full scroll), mobile
overflow 0.

### Page split (11 Dec 2026, stamp 20261211f)

Single page became landing, board and flood pages plus the vault.
`landing.js` owns the hero reveal, marquee and live count; `flood.js`
owns the scrub with a controls fallback under reduced motion. A malformed
script tag in the first split build was caught in local render testing
and fixed before deploy. Live count read 79 on deploy day (the daily
updater had retired two listings that morning).

### MASTER re-issue (11 Dec 2026, stamp 20261211g)

An Elephant-Goldfish review of this file found 4 Blockers, 10 Majors and
5 Nits: two contradictory systems, 69 undocumented tokens, no build spec,
and a stale floor PASS. Fixes shipped with this re-issue: tables rewritten
against the live CSS and JS (both breakpoints, three h1 treatments, real
reveal mechanics, hero/scrub/marquee parameters, listing schema, component
contracts); all tokens documented with measured pairings; CSS corrections
(trainee stripe darkened to 4.18:1, toggle borders to `--line-strong`,
header-link hover to 4.75:1, `.btn-hero` press neutralised under reduced
motion, scrub sticky fallback unified at 57px, meter radius 999px);
`landing.js`/`flood.js` now measure `--topnav-h`; landing gained a
`<main>` landmark. Floor checklist re-audited above.

### Taste patch (11 Dec 2026, stamp 20261211h)

From the Taste Skill smoke test of the landing page: `--hero-river`
deepened to `#0b6fae` (fill 4.95:1 on `--bg`, about 3.07:1 on mid-tone
photo ground; 3px stroke under 720px; mobile shade extended to 70%);
`.hero .last-updated` sits on a solid `--hero-card` chip so the dynamic
count clears 4.5:1 over the photo; `.brand` min-height 44px; nav links
become a scroll strip from 920px down (tablet wrap fixed); short-screen
hero (max-height 700px) tightens so the primary CTA sits inside the first
screen at 320x640 (measured bottom 608px); footer links gain a visible
focus ground. The marquee and cursor reveal remain Iskeel's directed
motion choices, recorded as known deviations from taste guidance.
Verified with Playwright CLI at 390, 320x640 and 834 widths, console
clean, sloplint clean.
