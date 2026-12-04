# Datadoghq.com teardown

- **Source:** https://www.datadoghq.com (scrapes: `firecrawl-datadog/dom/`, 8 dumps, all real)
- **Rebuild:** `datadog-rebuild/` — http://localhost:8482 (serve.js)
- **Pages (8):** index, pricing, product, about, blog, customers, security, careers
  - `/about` = Leadership page, `/security` = Trust Hub (post-restructure landings), `/product` = infra monitoring page.
- **Stack:** hybrid — marketing css absolute `/styles/*.min.css` (no fetch needed); `/blog` is separate Astro app (`/blog/_astro/`). `/assets/styles/*` refs are prod-404 (deploy-rotated).
- **Type:** National Web 68px/600 display + **22px/300 light body**. See `datadog-type-system`.
- **Color:** `#632ca6` purple + lavender ramp + purple-black `#110617` darks. See `datadog-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 unexpected 404s, broken imgs = trackers only.
- **Gotcha:** `_fetch-assets.js` BASE was `www.www.datadoghq.com` (sed ordering bug) — fixed; check BASE after sed when porting fetchers.
