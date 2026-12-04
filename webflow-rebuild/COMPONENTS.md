# Webflow.com teardown

- **Source:** https://webflow.com (scrapes: `firecrawl-webflow/dom/`, 11 dumps → 10 kept)
- **Rebuild:** `webflow-rebuild/` — http://localhost:8485 (serve.js)
- **Pages (10):** index, pricing, about, blog, customers, enterprise, feature_design, platform, templates, careers
  - `/product/designer` → prod 404 shell. Dropped.
- **Stack:** **Webflow itself** — assets on `cdn.prod.website-files.com` (+ legacy site ids for /templates), two compiled css bundles per page, `w-mod-js` + jsdelivr `brand_studio` custom components (miw-slider, accordion, persona-selector, fluted-glass). Icon fonts (`webflow-icons`, `swiper-icons`).
- **Type:** WF Visual Sans Variable (100–900) only — h1 80px/600. See `webflow-type-system`.
- **Color:** `#080808` ink + `#146ef5` single blue + `#f0f0f0` washes, hard edges. See `webflow-palette`.
- **Verify:** 10 pages × {1440,390}px — scrollWidth exact, broken:1 (1px tracker), only benign page-link 404s. Gotcha: filenames contain literal `%20` — serve.js tries decoded AND still-encoded paths.
