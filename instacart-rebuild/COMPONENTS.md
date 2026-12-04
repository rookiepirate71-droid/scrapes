# instacart.com teardown — localhost:8506

Production DOM lift, scripts kept where they hydrate cleanly. 4 pages:
index (storefront), company, health, careers.

## Stack map — THREE apps under one brand
- **index** = www.instacart.com storefront: rspack + Emotion (`e-*` classes),
  beetstrap design system (`/assets/beetstrap/`), image-server resizing
  (`/image-server/x428/...`), fonts on `d2guulkeunn7d8.cloudfront.net/assets/rspack/`
  (Instacart Sans VF + Instacart Contrast). Runtime Emotion css NOT in DOM dump —
  recovered via `_dump-css-live.js` → `runtime-index.css` (183KB).
- **company/health** = `company.instacart.com` Next.js app router
  (`/_next/` chunks+css, Contentstack images via `/_next/image?url=`).
  Canonical host differs from dump URL — root-relative assets 404 on www.
- **careers** = `www.instacart.careers` — separate Next build, own chunk hashes.

## Fixes this session
- Per-file pageHost mapping (careers→instacart.careers, company/health→company host)
- `/_next/image?url=` decoded to underlying Contentstack URL in fetch+lift+serve
- serve.js `/_next/` fallback route → local asset dirs (fixes ChunkLoadError →
  hydration error boundary wipe, "Application error" h=844)
- `_fetch-missing.js`: iterative lazy-chunk fetcher (health needed 3 rounds of
  runtime-requested chunks — 2405/3092/5467/7212/5726/9100/5282/8946/6105…)
- index: scripts STRIPPED (exception) — 81 tracker/pixel scripts threw
  `execStart` errors and injected layout; SSR DOM renders faithful without them
- company desktop sw=2137: carousel `width:100vw` tracks → `overflow-x:clip` on html/body
- index mobile sw=1082: 9-col category grid `.e-1h5i4fc` (`repeat(9,minmax(116px,1fr))`)
  had NO mobile rule in dumped css → appended flex+overflow-x:auto media query
  to runtime-index.css → sw 390 exact

## Verified @1440/@390
- company h=4081/3722 (dump ~4179), sw exact both
- careers h=3202 (dump 3127), sw exact both
- health h=11968 (dump 11983 — 15px), sw exact both
- index h=4777 (dump 5034, −257 lazy-content delta), sw exact both, broken=4 imgs
- Remaining 404s benign: `/api/page-available-locales`, `?_rsc=` prefetches,
  kameleoon engine.js, image-server filter variants

## Mined cards
- `instacart-type-system` — Instacart Sans VF wght+opsz, app-scale type (h1 26px!)
- `instacart-palette` — kale #003d29 + carrot #ff7009 + produce-named categoricals
