# hermes-agent.nousresearch.com — frontend teardown

Source: full HTML mirror (`hermes-site/`, 3,316 pages) + asset bundle
(`hermes-assets/`, 55 files, 47MB) crawled from `web-assets.nousresearch.com`.
Stack: Next.js (App Router, Turbopack build), React, Radix UI primitives,
Tailwind utilities + hand-rolled `hermes-*`/`hw-*`/`hpv2-*` component CSS.

## Design language — "terminal brutalism meets polish"

Opposite pole from ether.dev: crisp white paper, ELECTRIC blue, SQUARE
corners, condensed uppercase micro-labels, pixel-art accents. engineered,
not soft.

### Tokens (from `3bxkizw9l6uy0.css`)

```css
--hw-bg:#fdfdfd;            /* page paper — near-white, not warm */
--hw-fg:#1a1a1a;            /* ink */
--hw-accent:#0847c4;        /* primary blue */
--hw-teams-ink:var(--hermes-blue-dark-40);
--hpv2-body:#2b2b2b;        /* body text */
--hpv2-faint:#515151;       /* muted */
--hpv2-code-bg:#1a1a1a; --hpv2-code-fg:#fff;

/* neon accent ramp (status/decoration only) */
--hermes-color-blue:#0000f2;   /* THE brand moment color */
--hermes-color-cyan:#00f2f2;
--hermes-color-green:#00f279;
--hermes-color-red:#f20000;
--hermes-color-yellow:#f2f200; /* = --hermes-accent default */
--hermes-color-magenta:#f200f2; --hermes-color-orange:#f27900;
--hermes-color-pink:#f20079;   --hermes-color-indigo:#7900f2;
--hermes-color-neon:#79f200;   --hermes-color-neutral:#616191;

/* layer system — every surface derived by color-mix percentages */
--hermes-layer-dark:#000; --hermes-layer-light:#fff;
--hermes-layer-2/5/10/20/40/60/80/90/98 → color-mix(in srgb, base N%, transparent)
/* usage: --hermes-layer-light-98 = 98% white veil; --hermes-tone-dark-5 etc. */

--hw-frame:5px;             /* image frame border width */
--hw-teams-btn-h:36px; --hw-teams-btn-py:11px;
--hw-teams-col:1080px;      /* content column */
--hw-teams-hero-display:clamp(3.25rem,8.2vw,108px); /* desktop */
--hw-teams-hero-display:clamp(3.5rem,17vw,5.5rem);  /* mobile */
--hpv2-type-heading:80px; --hpv2-type-hero:108px;
--hpv2-type-info:10px; --hpv2-type-label:14px; --hpv2-type-small:13px;
--hw-noise-bg: /* SVG feTurbulence grain, 12.8rem tile — overlay on ALL art */
```

### Typography

- **Display/headings**: `Oswald` variable woff2 (weight 200–700). Hero h1
  weight **300**, line-height 1.1, letter-spacing **-0.02em**,
  `text-transform:none` (but page-level `text-transform:uppercase` hits
  everything else). Uses `text-box-trim: cap alphabetic` +
  `text-box-edge` — optical cap-height trimming, very refined.
- **Body/UI**: `Mona Sans` variable woff2 — weight 200–900 AND
  **font-stretch 75%–125%** (width axis!). Labels/buttons use
  `font-stretch:75%` / `font-variation-settings:"wdth" 75` → condensed caps.
- **Mono/code**: system mono stack for terminal snippet.
- Global `.hw-teams-page`: `text-transform:uppercase; font-synthesis:none;
  -webkit-font-smoothing:antialiased`.

### Buttons — square, condensed, animated border

`rounded-none` — NO border radius anywhere on buttons. 36px tall,
`font-mono` (condensed Mona Sans) uppercase `letter-spacing:.1em`,
14px/500. Variants: `primary` (ink bg), `secondary`
(`--hermes-layer-light-98` = 98% white veil), `hero-ghost`, `outline`.
Signature micro-interaction: `.hermes-button-hover-border` — an absolutely
positioned masked layer with a rotating conic-ish gradient arc
(`linear-gradient(160deg, transparent 15%, currentColor 20%, …)`)
that sweeps the border on hover/focus-visible, 2.23s linear infinite,
masked to a 1.25px ring via `mask-composite:exclude`.

### Surfaces & art

- Hairlines are `color-mix` ink percentages, not solid grays.
- Every image gets the `--hw-noise-bg` SVG turbulence grain overlay
  (`.hw-noise`) + `--hw-frame:5px` framing.
- Feature art: 320px-tall figures, `hw-parallax` images (scroll parallax).
- Section headers pair Oswald h2 with a **pixel-art SVG icon** (8-bit
  grid path, `text-[var(--hermes-primary)]`, size-6).

## Homepage component map (DOM order)

1. `header.marketing-header` — `data-surface="brand"`, sticky z-90.
   Nav: "Nous | Hermes Agent | Community | Portal" + CTA "Install Hermes".
   (Two nav variants in DOM: `data-pro-nav`, `data-research-nav`.)
2. `section.landing-hero` — 2-col grid `minmax(1fr) minmax(1fr)`,
   min-height 520px, padding-block 80px. Left: h1 in THREE spans
   ("The Agent" / "That Grows" / "With You" — staggered line reveal),
   action row: [Download desktop app ▾ menu] [Deploy to the cloud],
   install terminal widget (tabs `: macOS : : Linux : : Windows :`,
   code `curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash`,
   copy button). Right: `figure.landing-hero-art.hw-hero-parallax` — bare `hero.webp` (631×793, aria-hidden), NO frame/noise; scroll parallax via `--hw-hero-progress`.
3. `section.landing-downloads#downloads` — **`background:var(--hermes-primary)`
   = #0000f2 electric blue band**, white text. "Hermes Desktop App /
   Available across all computers." Looping muted `desktop-preview.webp`
   poster + `hermes-desktop.mp4` video. `landing-platforms` 3-col grid:
   macOS 12+ (Download desktop app → .dmg), Windows 10/11 (Microsoft Store
   + "Download .exe instead"/"View Store in browser" links), Any distro
   (Install via terminal). Each card: platform icon svg, art figure
   (`platform-art.webp` shared, per-OS icon sizing 15.5/17.7/22.4px),
   OS name, subtitle, square secondary button.
4. `section.landing-features#features` — padding-block 180px 80px.
   h2 "Features" + pixel icon. `landing-feature-grid` 3×2, gap 80px 40px,
   each `.landing-feature` spans 3 rows (subgrid): heading block
   (`#N Connect` 10px uppercase meta label + Oswald title + description),
   then 320px art figure with parallax webp + noise.
   Order: #1 Lives Everywhere(feature-connect), #2 Persistent Memory,
   #3 Focused Automation, #4 Tasks Multiplied, #5 Browse the Web,
   #6 Isolated Sandboxing.
5. `section#faqs` — `bg-hermes-paper`, "FAQs" h2 + "View Docs" link.
   5-item accordion (pricing, getting started, chatting, data
   persistence, stopping agent). Also emits FAQPage JSON-LD.
6. `section.landing-portal#portal` — "Nous Portal" plans:
   Create account / Sign in buttons, 4-tier table
   Free / Plus($20) / Super($100) / Ultra($200), rows: Price, Best for,
   Usage, Models, Hosted tools, Cloud hosting, Rate limits; Start buttons.
   `portal-art.svg` backdrop art.
7. `footer` — link columns (Research / Products / Resources / Platform /
   Community), giant "NOUS RESEARCH" Oswald wordmark treatment
   (`.hw-footer-wordmark`, scroll-driven fixed footer with orb artwork —
   simplified in rebuild), © 2026 Nous Research + MIT/Terms/Privacy.

## Motion (22 keyframes in bundle)

- `hw-arc-stroke`, `hermes-button-border` — button border sweep (above)
- `hpv2-hatch-crawl`/`-back` — marching-ants hatch on focus/selection
- `hpv2-claim-rise`, `hpv2-claim-spinner`, `hpv2-attention-pulse` — UI states
- `march` — dotted line march (connectors/flows)
- `gradient-stroke` — animated gradient borders
- `hw-footer` scroll-linked opacity/filter soften
- `slide-up/down`, `fade-in/out`, `toast-in/out`, `spin-slow`, `blink`
- Install terminal: `hw-install-terminal` width 450px; body bg
  `--hermes-blue-dark-40` = `color-mix(#0000f2 60%, #000)` ≈ **#000091**,
  `border-radius:6px`, padding 4px. Label "INSTALL VIA TERMINAL" 10px
  uppercase meta above. Tabs = 3-col grid, inactive = white-10% bg +
  underline + dim `:` spans, ACTIVE = `#0000f2` bg, no underline,
  colons full opacity; first/last tabs rounded 4px outer corners.
  Panel row: `# hermes-agent.nousresearch.com — frontend teardown

Source: full HTML mirror (`hermes-site/`, 3,316 pages) + asset bundle
(`hermes-assets/`, 55 files, 47MB) crawled from `web-assets.nousresearch.com`.
Stack: Next.js (App Router, Turbopack build), React, Radix UI primitives,
Tailwind utilities + hand-rolled `hermes-*`/`hw-*`/`hpv2-*` component CSS.

## Design language — "terminal brutalism meets polish"

Opposite pole from ether.dev: crisp white paper, ELECTRIC blue, SQUARE
corners, condensed uppercase micro-labels, pixel-art accents. engineered,
not soft.

### Tokens (from `3bxkizw9l6uy0.css`)

```css
--hw-bg:#fdfdfd;            /* page paper — near-white, not warm */
--hw-fg:#1a1a1a;            /* ink */
--hw-accent:#0847c4;        /* primary blue */
--hw-teams-ink:var(--hermes-blue-dark-40);
--hpv2-body:#2b2b2b;        /* body text */
--hpv2-faint:#515151;       /* muted */
--hpv2-code-bg:#1a1a1a; --hpv2-code-fg:#fff;

/* neon accent ramp (status/decoration only) */
--hermes-color-blue:#0000f2;   /* THE brand moment color */
--hermes-color-cyan:#00f2f2;
--hermes-color-green:#00f279;
--hermes-color-red:#f20000;
--hermes-color-yellow:#f2f200; /* = --hermes-accent default */
--hermes-color-magenta:#f200f2; --hermes-color-orange:#f27900;
--hermes-color-pink:#f20079;   --hermes-color-indigo:#7900f2;
--hermes-color-neon:#79f200;   --hermes-color-neutral:#616191;

/* layer system — every surface derived by color-mix percentages */
--hermes-layer-dark:#000; --hermes-layer-light:#fff;
--hermes-layer-2/5/10/20/40/60/80/90/98 → color-mix(in srgb, base N%, transparent)
/* usage: --hermes-layer-light-98 = 98% white veil; --hermes-tone-dark-5 etc. */

--hw-frame:5px;             /* image frame border width */
--hw-teams-btn-h:36px; --hw-teams-btn-py:11px;
--hw-teams-col:1080px;      /* content column */
--hw-teams-hero-display:clamp(3.25rem,8.2vw,108px); /* desktop */
--hw-teams-hero-display:clamp(3.5rem,17vw,5.5rem);  /* mobile */
--hpv2-type-heading:80px; --hpv2-type-hero:108px;
--hpv2-type-info:10px; --hpv2-type-label:14px; --hpv2-type-small:13px;
--hw-noise-bg: /* SVG feTurbulence grain, 12.8rem tile — overlay on ALL art */
```

### Typography

- **Display/headings**: `Oswald` variable woff2 (weight 200–700). Hero h1
  weight **300**, line-height 1.1, letter-spacing **-0.02em**,
  `text-transform:none` (but page-level `text-transform:uppercase` hits
  everything else). Uses `text-box-trim: cap alphabetic` +
  `text-box-edge` — optical cap-height trimming, very refined.
- **Body/UI**: `Mona Sans` variable woff2 — weight 200–900 AND
  **font-stretch 75%–125%** (width axis!). Labels/buttons use
  `font-stretch:75%` / `font-variation-settings:"wdth" 75` → condensed caps.
- **Mono/code**: system mono stack for terminal snippet.
- Global `.hw-teams-page`: `text-transform:uppercase; font-synthesis:none;
  -webkit-font-smoothing:antialiased`.

### Buttons — square, condensed, animated border

`rounded-none` — NO border radius anywhere on buttons. 36px tall,
`font-mono` (condensed Mona Sans) uppercase `letter-spacing:.1em`,
14px/500. Variants: `primary` (ink bg), `secondary`
(`--hermes-layer-light-98` = 98% white veil), `hero-ghost`, `outline`.
Signature micro-interaction: `.hermes-button-hover-border` — an absolutely
positioned masked layer with a rotating conic-ish gradient arc
(`linear-gradient(160deg, transparent 15%, currentColor 20%, …)`)
that sweeps the border on hover/focus-visible, 2.23s linear infinite,
masked to a 1.25px ring via `mask-composite:exclude`.

### Surfaces & art

- Hairlines are `color-mix` ink percentages, not solid grays.
- Every image gets the `--hw-noise-bg` SVG turbulence grain overlay
  (`.hw-noise`) + `--hw-frame:5px` framing.
- Feature art: 320px-tall figures, `hw-parallax` images (scroll parallax).
- Section headers pair Oswald h2 with a **pixel-art SVG icon** (8-bit
  grid path, `text-[var(--hermes-primary)]`, size-6).

## Homepage component map (DOM order)

1. `header.marketing-header` — `data-surface="brand"`, sticky z-90.
   Nav: "Nous | Hermes Agent | Community | Portal" + CTA "Install Hermes".
   (Two nav variants in DOM: `data-pro-nav`, `data-research-nav`.)
2. `section.landing-hero` — 2-col grid `minmax(1fr) minmax(1fr)`,
   min-height 520px, padding-block 80px. Left: h1 in THREE spans
   ("The Agent" / "That Grows" / "With You" — staggered line reveal),
   action row: [Download desktop app ▾ menu] [Deploy to the cloud],
   install terminal widget (tabs `: macOS : : Linux : : Windows :`,
   code `curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash`,
   copy button). Right: `figure.landing-hero-art.hw-hero-parallax` — bare `hero.webp` (631×793, aria-hidden), NO frame/noise; scroll parallax via `--hw-hero-progress`.
3. `section.landing-downloads#downloads` — **`background:var(--hermes-primary)`
   = #0000f2 electric blue band**, white text. "Hermes Desktop App /
   Available across all computers." Looping muted `desktop-preview.webp`
   poster + `hermes-desktop.mp4` video. `landing-platforms` 3-col grid:
   macOS 12+ (Download desktop app → .dmg), Windows 10/11 (Microsoft Store
   + "Download .exe instead"/"View Store in browser" links), Any distro
   (Install via terminal). Each card: platform icon svg, art figure
   (`platform-art.webp` shared, per-OS icon sizing 15.5/17.7/22.4px),
   OS name, subtitle, square secondary button.
4. `section.landing-features#features` — padding-block 180px 80px.
   h2 "Features" + pixel icon. `landing-feature-grid` 3×2, gap 80px 40px,
   each `.landing-feature` spans 3 rows (subgrid): heading block
   (`#N Connect` 10px uppercase meta label + Oswald title + description),
   then 320px art figure with parallax webp + noise.
   Order: #1 Lives Everywhere(feature-connect), #2 Persistent Memory,
   #3 Focused Automation, #4 Tasks Multiplied, #5 Browse the Web,
   #6 Isolated Sandboxing.
5. `section#faqs` — `bg-hermes-paper`, "FAQs" h2 + "View Docs" link.
   5-item accordion (pricing, getting started, chatting, data
   persistence, stopping agent). Also emits FAQPage JSON-LD.
6. `section.landing-portal#portal` — "Nous Portal" plans:
   Create account / Sign in buttons, 4-tier table
   Free / Plus($20) / Super($100) / Ultra($200), rows: Price, Best for,
   Usage, Models, Hosted tools, Cloud hosting, Rate limits; Start buttons.
   `portal-art.svg` backdrop art.
7. `footer` — link columns (Research / Products / Resources / Platform /
   Community), giant "NOUS RESEARCH" Oswald wordmark treatment
   (`.hw-footer-wordmark`, scroll-driven fixed footer with orb artwork —
   simplified in rebuild), © 2026 Nous Research + MIT/Terms/Privacy.

## Motion (22 keyframes in bundle)

- `hw-arc-stroke`, `hermes-button-border` — button border sweep (above)
- `hpv2-hatch-crawl`/`-back` — marching-ants hatch on focus/selection
- `hpv2-claim-rise`, `hpv2-claim-spinner`, `hpv2-attention-pulse` — UI states
- `march` — dotted line march (connectors/flows)
- `gradient-stroke` — animated gradient borders
- `hw-footer` scroll-linked opacity/filter soften
- `slide-up/down`, `fade-in/out`, `toast-in/out`, `spin-slow`, `blink`
 prompt + mono code + copy button.
- Install terminal tabs: Radix tabs, `animation-duration:0s` on SSR

## Rebuild notes

- Everything above is reconstructable: fonts + all art are local now.
- The button border-sweep and grain overlay are the two details that
  make it feel "Nous" — don't skip them.
- `text-box-trim` needs Chromium 133+; provide fallback.

## Page 2 — /desktop (rebuilt as desktop.html)

Same design system, compact variant (`landing-hero--compact`: padding
`clamp(28px,6vh,60px)`, grid min-height 0, tighter copy gap).

- H1 "Hermes Desktop" (2 spans) + one-line app description
- Actions: same download dropdown ONLY — **no install terminal on
  this page** (verified: `hw-install-terminal` absent from crawled HTML)
- `.landing-hero-overview` block (margin-top clamp(20px,4vh,40px), max-w 640):
  10px meta label "What is Hermes Agent?" → Oswald h2 tagline → 2 body
  paragraphs (agent intro + desktop/plugins pitch)
- Then identical downloads band + platform columns
- FAQ set differs (5 desktop-specific Qs — extracted from FAQPage JSON-LD)
- Footer identical

## /compare (compare.html)
- Hero: eyebrow "Compare" (mono label), h1 "Hermes Agent compared", lede, CTAs Install/See the field, meta line "Researched by the Nous Research team · Updated November 11, 2026"
- `#why`: 4 numbered cards `[ 01 ]`..`[ 04 ]` — Oswald h3 + body, 2-col grid w/ hairline dividers
- `#field`: "The field" — 13-product × 7-question comparison table (min-width 880px, horizontal scroll), reuse `.plan-table`
- `#fit`: "Which agent fits you" — 5 rows: Oswald question | body answer | mono "Read →" link
- `#comparisons`: 12-card grid `Hermes Agent vs X` — Oswald h3 + mono tag ("Cloud agent · Vendor") + desc + "Read →"
- `#faqs`: 8 items verbatim

## /compare/<slug> (compare-openclaw.html — template for all 12)
- Hero: eyebrow "Compare · <tag> · Checked <date>", h1 "Hermes Agent vs X",
  lede, 3 CTAs (Download desktop app / Deploy to the cloud / Read the full comparison),
  meta line, then **Key differences** inset table (claim | Hermes | Them)
- Why: same 4-card numbered grid, copy rewritten per comparison
- Which to pick: 2-col hairline grid — Them (dimmed h3) | Hermes Agent
- At a glance: 3-col table Topic | Hermes Agent | Them, "✓" accent marks edge rows
- Switch: numbered steps 01-03 + `#000091` mini terminal block `$ hermes migrate …`
- FAQs: 8 items per comparison (verbatim)
- In detail: 6 long-form h3+p subsections (~7 paragraphs total)
- Sources: `<details>` with 27-item 2-col link list
- More comparisons: same 12-card grid, current page marked "You are here →"

## /docs (docs.html)
- Docs shell: 250px sticky left sidebar (mono uppercase group labels + links,
  active = accent) | content col max-width 880px
- Content: h1 + tagline → CTA row (Get Started / Bot Mode / Desktop / GitHub)
  → Install (OS variants, `#000091` cmd chips, "Fastest path" callout)
  → What is → Quick Links (**emoji cards**, 3-col hairline grid — docs uses
  emoji, marketing uses pixel icons) → Key Features (accent-square bullet list)
  → "For LLMs" box (/llms.txt, /llms-full.txt)

## /marketplace (marketplace.html)
- Hero: eyebrow "Official Marketplace", h1, tagline, Install CTA,
  meta "Terms · Privacy Policy · Updated 1 hour ago · 2,846 plugins"
- Featured Plugins: 5-card row (carousel on real site) — tier badge
  (Official/Experimental/Labs), Oswald name, desc, dashed "Disclosure —"
  note, `#000091` install cmd chip, Install in Hermes + Plugin Details
- Browse: 12 filter chips = tier (Official 26 / Verified 19 / Community 2801)
  + 9 categories with counts (Tools 1385 … Voice 66)
- Grid: 71 plugin cards (of 2,846 total; first page) — author (12px .45),
  bold name, 3-line desc, tier+category badges, install count + pixel glyph
- Dev CTA: "Developer? Create a Hermes extension…" + Developer Section btn

## /marketplace/<slug> (marketplace-blender.html — template for all 2,846)
- Breadcrumb "← All plugins" → header card: tier+name badges, Oswald h1,
  tagline, meta row (author · installs · category · version · updated),
  right rail = Install btn + `#000091` cmd chip
- About: tagline + Disclosure paragraph verbatim
- README body: h2 sections, h3 subsections, `<pre>` cmd blocks, disclosure/
  security/licensing honesty copy — all verbatim from page
- Install section repeats cmd + platform/added/source meta
- "More by <author>": related mk-cards

## SEO landing pages (open-source-ai-agent.html — template for all 6:
## ai-agent-for-work, ai-agent-hosting, ai-agent-platform, ai-models,
## open-source-ai-agent, personal-ai-agent)
- Alt header: anchor nav (Features/How it works/Pricing/FAQ) + Start +
  "Plus, $20/mo" dual CTA
- Hero: eyebrow + long-tail h1 + lede + dual CTA + compact terminal widget
  (same .term-* styles) + platform chips row (Telegram/Discord/Slack/
  WhatsApp/Email/CLI) + 3-cell trust row
- #control: 6 numbered cells (#1-#6) — "you control" argument
- #install: 3 numbered steps + Desktop card
- #models: "200+ models" Oswald count + mono search input + scrollable
  model list (373 rows: name | in/out price per 1M) — live catalog, filterable
- #pricing: same plan-table, tighter copy
- #host: 2-cell Desktop/Cloud grid
- #faqs: 6 items + closing CTA band (h2 + dual CTA, centered)

## /docs/<section>/<page> (docs-quickstart.html — template for all 439 docs)
- METHOD CHANGE: for long-form SSG prose pages, don't retype — lift the
  rendered <body> innerHTML verbatim (minus <script>), link the page's own
  compiled CSS bundle (docs/assets/css/styles.*.css → assets/docs.css),
  keep the sidebar/TOC markup as-is. Result is near-pixel-faithful including
  tables, code blocks, admonitions.
- Docs chrome: own header (Docs/Marketplace/Download/lang/Search), left nav
  tree with expanded section children, "On this page" TOC, article prose,
  "Edit this page" footer link. Fonts: Inter + JetBrains Mono via Google
  Fonts import inside docs.css. Logos at /docs/img/logo*.png (redirect to
  nousresearch.github.io — vendored locally).
- Interactive bits that need JS shims or stay static: search box (can focus
  input), sidebar collapse, TOC scrollspy — content fully readable without.

## ALL 437 docs pages — batch-lifted via _lift-docs.js
- Every docs/**/index.html → docs/<path>.html with body verbatim + real
  docs.css (served at /docs/assets/css/styles.12313898.css) + vendored
  favicon + logos. Canonical URLs work: /docs/getting-started/quickstart etc.
- serve.js now resolves /path → /path.html → /path/index.html fallbacks.
- docs.html (hand-built) still serves /docs landing; lifted pages link
  back to it via sidebar.

## FULL-SITE LIFT (_lift-all.js) — every remaining page
- 2,874 pages batch-lifted: all 2,845 marketplace details, 12 vs-pages,
  5 SEO landings (+desktop skip-guard). Body verbatim, scripts stripped,
  self-links rewritten root-relative (origin stripped) so nav stays local.
- All 13 marketing CSS chunks vendored to mkt/css/ (some pages reference
  different chunk subsets — _lift-all doesn't download; collect union of
  hrefs across pages, then fetch missing).
- Hand-built showcase pages kept at root (index/desktop/compare/
  compare-openclaw/docs/marketplace/marketplace-blender/
  open-source-ai-agent); lifted pages serve canonical paths
  (/compare/claude-code, /marketplace/<slug>, /ai-models, ...).
- Site total: ~2,880 pages, ~500MB, all real production CSS.

## Mobile pass (390px) — fixes applied
- `.term-wrap{width:100%}` — hero-copy is flex align-items:flex-start so
  children shrink-to-fit; term widget was sizing to nowrap cmd text (539px)
- Grid tracks must be `minmax(0,1fr)` not `1fr` everywhere incl. media
  queries — `1fr` = minmax(auto,1fr) refuses to shrink below min-content
- `.m-author` needs truncate (nowrap+ellipsis) — 22-char GitHub usernames
  overflowed 2-col cards by 6px
- `.m-foot` flex-wrap for badge+count rows; `.m-desc` proper
  -webkit-box line-clamp (stray `-webkit-box-orient:!important` typo removed)
- `.header-cta` flex-wrap
