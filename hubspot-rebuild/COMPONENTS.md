# HubSpot.com teardown

- **Source:** https://www.hubspot.com (scrapes: `firecrawl-hubspot/dom/`, 6 dumps)
- **Rebuild:** `hubspot-rebuild/` — http://localhost:8467 (serve.js)
- **Pages (6):** index, pricing, products, customers, about, blog
- **Stack:** HubSpot CMS — `hubfs/hub_generated/module_assets/` per-module css (absolute same-host) + `/hs-fs/hubfs/` image CDN with `?width=&height=&name=` resize params.
- **Incidents fixed:**
  - svc-scrape 90s timeouts on pricing/products/customers/about → `_dump-live.js` direct playwright.
  - `?dpl`-style image URLs with `%20`/`%2c` escapes saved literally → serve.js decodes request path but files were stored encoded; fixed by decoded-name copies (53 files) + decoded dir renames (32 dirs).
  - srcset ` 1x` suffixes defeated the quote-anchored asset regex → `_fetch-images.js` looser pass (204 urls, 198 ok).
  - Absolute `https://www.hubspot.com/` links localized to root-relative post-lift.
- **Type:** HubSpot Serif **65px/300** + HubSpot Sans **16px/300** — lightest weight pairing mined. See `hubspot-type-system`.
- **Color:** full orange ramp `#ff4800→#9f2800` on cream `#f8f5ee`. See `hubspot-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 404s, only Bing ad pixel "broken".
- **Cards mined:** `hubspot-type-system`, `hubspot-palette`.
