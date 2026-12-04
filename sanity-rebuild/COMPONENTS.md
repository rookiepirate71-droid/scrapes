# Sanity.io teardown

- **Source:** https://www.sanity.io (scrapes: `firecrawl-sanity/dom/`, 9 dumps → 8 kept)
- **Rebuild:** `sanity-rebuild/` — http://localhost:8474 (serve.js)
- **Pages (8):** index, pricing, docs, blog, customers, enterprise, studio, plugins
  - `/about` → canonical = homepage (duplicate), dropped.
- **Stack:** Astro (`data-astro-cid`, `/_astro/` hashed chunks + `/static/`), Vercel `?dpl=` params, `/_vercel/insights` scripts. Images mostly absolute `cdn.sanity.io` (their own CDN, left live).
- **Icons:** `/iconophor/sanity-icons/3.7.4/<name>?replace-colors=currentColor&symbol=true#icon` — Sanity's icon service, 565 refs but single query variant; extensionless svg needs `image/svg+xml` mime rule in serve.js (like convex `/_img/`).
- **Sub-app:** `/docs` is a nested Astro deploy at `/docs/_astro/` — fetched separately.
- **Type:** Waldenburg serif 72px/400 hero-words + 48px/400 h2 + IBM Plex Mono 13px labels. See `sanity-type-system`.
- **Color:** `#0b0b0b` ink + P3-twin accents, categorical blue/green/magenta/yellow base+dim system. See `sanity-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 unexpected 404s.

## Lift notes

- `_fetch-assets.js`: 90 `/_astro|/static` refs + css url() phase2. `_fetch-icons.js`: 58 iconophor+docs assets.
- Manual: `/docs/static/images/hero/background-light.svg` (css-only ref).
- index scrape needed a retry (`_svc-scrape2` hit a mid-scroll navigation).
