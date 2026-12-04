# asana.com teardown — COMPONENTS.md

Rebuild: `asana-rebuild/` on http://localhost:8496 — 8 pages, production lift.

## Pages
index, pricing, features, customers, about, careers, blog, enterprise.

## Stack — Next.js + Emotion + Lausanne
- Next.js `/_next/static/css/*.css?dpl=` (skew params stripped at fetch).
- **Emotion CSS-in-JS**: `css-*`/`e1*` hashed classes — many rules only exist
  in JS-injected stylesheets → needed per-page `runtime-*.css` dumps
  (`_dump-css-live.js`, ~1.2MB each). After injection every desktop height
  matched live **exactly**.
- `/assets/dist/hashed/css/` global+reskin bundles; fonts `/fonts/lausanne/`.
- Media CDN `assets.asana.biz` (cloudinary transforms); `luna1.co` marketing.
- Favicon 401s + tracker 404s — benign.

## Gotchas solved
- Accordions/collapsed sections rendered expanded without runtime css
  (features 14204 vs live 9918) → runtime css dump fixed ALL pages to
  pixel-exact heights.
- runtime css url()s aren't rewritten by lift → `/fonts/lausanne/*.otf`
  404s; patched all 8 runtime files (19 url()s each).
- enterprise@390: slick-carousel cards grid overflows (live wraps in
  `slick-list ov=hidden` at runtime) → `overflow:hidden` on cardsGrid ≤900px.
- blog@390: pagination "Next" LI +7px → nav overflow:hidden ≤900px.
- pricing@390 sw=393 — **prod-identical**.

## Type — TWK Lausanne, LIGHT display weights
- **TWK Lausanne** everywhere (custom Commercial Type family, 250–550 otf
  weights shipped). h1/h2 at **300** — 64px/300 lh=64px, 54px/300.
  Lightest display weight in the library (Spotify 900 → Airbnb 700 →
  Asana 300 — full spectrum now covered).
- Body 16px, secondary `#646f79` rgb(100,111,121).

## Palette
- Brand violet `#796eff` + deep `#635ac7`; coral-red `#f06a6a`/`#cd4848` accent;
  blue `#00b2ff`; blue-black ink ramp `#0d0e10`/`#151b26`/`#222b37`/`#23282f`;
  paper `#fff`/`#f6f8f9`; hairlines `#e0e6e8`.

## Verified
8 pages × {1440,390}: **all desktop heights exactly match live**, sw exact
(pricing 393 prod-identical), zero 404s, hidden elements all legit
(carousel slides, dialogs, language picker).
