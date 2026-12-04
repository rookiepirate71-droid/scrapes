# zapier.com teardown — COMPONENTS.md

Rebuild: `zapier-rebuild/` on http://localhost:8491 — 6 pages, production lift.

## Pages
index, pricing, about, apps, blog, enterprise.

## Stack
- Next.js on **`marketing-site.vercel.zapier.com`** (Vercel-hosted, `?dpl=`
  skew params — stripped at fetch, content-hash filenames resolve anyway).
- 8+ route-split css files `/_next/static/css/` + `/_next/static/chunks/`.
- Media CDN spread: `images.ctfassets.net` + `videos.ctfassets.net`
  (Contentful), `res.cloudinary.com/zapier-media/` (video transforms),
  `cdn.zapier.com/img/services/` (**`?size=` param REQUIRED — bare path 400s**).
- Heavy ad pixels (HubSpot, FullStory, TikTok, Clearbit, OpenAI ads) — stripped.

## Gotchas solved
- `//images.ctfassets.net/...` **protocol-relative** URLs — lift rw() now
  handles `//host` (was producing `/assets/www...//host` double-hosts);
  130 backfilled assets, 0 fails.
- `cdn.zapier.com` needs `?size=` — fetch keeps query in job key, stores at
  clean path (first variant wins; serve.js strips query).
- `/_next/image?url=<encoded>` optimizer refs rewritten to
  `/assets/<host>/_next/image?url=...` — serve.js route decodes `url=` param
  → serves local asset (ignores w/q hints, browser scales original).
- Fixed `1425px` document width on index/pricing/about/enterprise — **prod-
  identical** (live sw=1425@1440, 375@390; index h=17429 exact match).
- One cloudinary video URL mangled by comma-containing transform params —
  single 404, video-only, prod-degraded anyway.

## Type
- Display: **Degular Display** 164.58px/500 lh 0.85 — massive condensed hero.
- Body: Inter 3057 uses + JetBrains Mono 3720 (code/product UI heavy) +
  Literata serif + "Serrif" custom + -apple-system-body inside product mocks.

## Palette (measured)
- paper `rgb(255,254,251)` · washes `rgb(248,244,240)`/`rgb(236,234,227)`
- ink `rgb(32,21,21)` warm brown-black · `rgb(54,52,46)` secondary
- CTA orange `rgb(255,79,0)` (#FF4F00) on `rgb(255,254,251)` text.

## Verify
6 pages × {1440,390}: sw prod-identical, index h exact, ~zero 404s (1
cloudinary video), 1 tracker img per page.
Cards: zapier-type-system, zapier-palette.
