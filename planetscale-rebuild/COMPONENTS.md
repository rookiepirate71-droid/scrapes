# PlanetScale.com teardown

- **Source:** https://planetscale.com (scrapes: `firecrawl-planetscale/dom/`, 9 dumps)
- **Rebuild:** `planetscale-rebuild/` — http://localhost:8472 (serve.js)
- **Pages (9):** index, pricing, docs, about, blog, customers, enterprise, vitess, postgres
- **Stack:** Vite-style hashed assets (`/assets/styles-BFOXMJcU.css` single 98KB Tailwind v4 bundle + 78 hashed media/svg files), `--spacing`/`--text-*` token utilities. `/docs` is a **Mintlify** sub-app (`/docs/_mintlify/` 24 assets fetched separately).
- **Type:** **monospace everywhere** — `body{font-family:var(--font-mono)}`; h1 16px/700 with orange `border-left:2px` prompt style; `.sans-prose` opt-in for prose. See `planetscale-type-system`.
- **Color:** `#f35815` safety-orange accent + Tailwind 50–950 ramps, light/dark var-swap. See `planetscale-palette`.
- **Verify:** 9 pages × {1440,390}px — scrollWidth exact, 0 broken images, 0 unexpected 404s.

## Scrape notes

- index/pricing **never reach domcontentloaded** headless (60s+ timeouts, all three scraper variants) — captured via `:3003/scrape` service instead (91/96KB, real h1+footer).
- Other pages ARE genuinely compact: live postgres = 4,216px tall, 35 divs, 6.1k chars innerText — verified identical live-vs-dump. PlanetScale marketing pages are minimal by design.
- imgix CDN (`planetscale-images.imgix.net`) left absolute.

## Lift notes

- `_fetch-assets.js`: 79 `/assets/*` refs, 0 fails. `_fetch-mintlify.js`: 24 docs-subapp assets. Manual: 2 `/docs/images/logos/neki*.svg` (css-only refs).
