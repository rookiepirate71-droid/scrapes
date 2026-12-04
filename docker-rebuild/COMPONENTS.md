# Docker.com teardown

- **Source:** https://www.docker.com (scrapes: `firecrawl-docker/dom/`, 8 dumps → 8 kept)
- **Rebuild:** `docker-rebuild/` — http://localhost:8488 (serve.js)
- **Pages (8):** index, pricing, products-docker-desktop, company, blog, customers, solutions-developer, why-docker
- **Stack:** **WordPress** — custom "ponyo" block theme (`/app/themes/ponyo/dist/{css,blocks}` + `assets/design-system/`), `/app/uploads/` media, `?ver=` cache-busts, syntaxhighlighter3 plugin. First WP teardown.
- **Type:** GT Planar 72px/**400** display + GT Standard body + GT Mono + legacy Inter. See `docker-type-system`.
- **Color:** warm paper `rgb(255,253,250)` + `#101010` dark bands + Docker blue `rgb(71,91,255)` + oklch body ink. See `docker-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 unexpected 404s (only prod-404 old-theme font refs + 1 late-fetched python.svg).
