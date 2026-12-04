# DigitalOcean.com teardown

- **Source:** https://www.digitalocean.com (scrapes: `firecrawl-digitalocean/dom/`, 8 dumps → 8 kept)
- **Rebuild:** `digitalocean-rebuild/` — http://localhost:8486 (serve.js)
- **Pages (8):** index, pricing, products-droplets, about, blog, customers, docs, company-careers
- **Stack:** Next.js under `/_do-www-marketing/<dpl>/_next/` basePath (Render-family), **runtime design-tokens css API** (`/api/static-content/v1/design_tokens/css`), per-page `<link rel="preload" imagesrcset>` hints, DO image proxy `api/static-content/v1/images?src=<enc>&width=N` (decoded in serve.js → inner asset), blog images on `doimages.nyc3.cdn.digitaloceanspaces.com`, docs = separate picocss app on docs.digitalocean.com.
- **Type:** Plus Jakarta Sans 48px/**800** display + Inter body + JetBrains/Geist Mono. See `digitalocean-type-system`.
- **Color:** post-rebrand dark teal `#000f0f` + sea-glass `rgb(35,127,140)` — old DO blue gone. See `digitalocean-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, **0 broken, 0 unexpected 404s** on all pages. Gotchas: `imagesrcset` attr contains `srcset="` substring (rewrite order matters); `/api/...images?src=` inner URLs needed a dedicated backfill fetch (`_fetch-inner.js`, 90 imgs); root-relative regex must use lookahead not consume (quote-eating bug).
