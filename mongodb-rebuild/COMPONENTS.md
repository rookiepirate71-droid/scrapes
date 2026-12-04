# mongodb.com teardown — COMPONENTS.md

Rebuild: `mongodb-rebuild/` on http://localhost:8489 — 8 pages, production lift.

## Pages
index, pricing, products-platform, company, blog, customers, docs, solutions-use-cases.

## Stack
- Next.js classic `/_next/static/css|chunks` + **Contentstack CMS** media:
  `images.contentstack.io` (img), `assets.contentstack.io` (fonts/js),
  `webimages.mongodb.com` (`/_com_assets/` icons/svg), `static.mongodb.com`
  (legacy fonts/css — **403s datacenter fetches**; live fonts all on contentstack).
- `/docs` = nested Next app under `/docs/_next/` — needed its own prefix in
  fetch+lift (PREFIX must include `docs/_next`).
- `data-emotion` critical css inlined; heavy ad pixels (Segment/Marketo/Bing/
  adnxs) present as `<img>` trackers — harmless 1px, left in DOM.
- Fonts: Sohne (body) / Sohne Condensed (display, w700) / Sohne Mono / MongoDB
  Value Serif — all woff2 on assets.contentstack.io. Legacy Euclid/DINOT/DINWeb
  @font-faces ship but unused + un-fetchable.

## Type
- h1 32px/700 Sohne Condensed (deliberately compact); hero tagline `<p>` 64px/700;
  product H2s 48–58px/700; lh ~0.95, tracking -0.01em.
- Body Sohne 16px; Value Serif for editorial accents.

## Palette (measured)
- paper `rgb(253,254,236)` pale chartreuse · ink `rgb(6,22,33)` · green
  `rgb(0,237,100)` CTA · blue `rgb(0,108,250)` links · pine `rgb(0,104,74)` ·
  dark bands `rgb(0,30,43)`/`rgb(32,49,60)` · wash `rgb(243,245,230)`.

## Verify
8 pages × {1440,390}: scrollWidth exact except docs (519 — prod identical,
min-width docs app) and blog +2px. 404s: prod-dead `ai_2%20_new_inverse.svg`,
`/false` tracker on pricing, ad pixels. Cards: mongodb-type-system, mongodb-palette.
