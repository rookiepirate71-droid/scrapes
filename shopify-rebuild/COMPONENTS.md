# Shopify.com teardown

- **Source:** https://www.shopify.com (scrapes: `firecrawl-shopify/dom/`, 6 dumps via `_svc-scrape.js`; India locale)
- **Rebuild:** `shopify-rebuild/` — http://localhost:8465 (serve.js)
- **Pages (6):** index (683KB), pricing (1.6MB), enterprise (1.3MB), start, blog, editions
- **Stack:** Remix app — **Tailwind v4.1.18 fully inlined** in `<style data-inline-stylesheet>` (304KB compiled css, zero external stylesheets). All assets absolute on `shopify-assets.shopifycdn.com/shopifycloud/world/brochure/` (Remix chunks + images + fonts). Simplest lift pattern: carry head, strip scripts, done.
- **Type:** Shopify-Inter **96px/300** — lightest display weight mined. See `shopify-type-system`.
- **Color:** mint `#36f4a4` + green-tinted darks + Tailwind zinc ramp. See `shopify-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 404s, 0 errors. (One transient verify hang from shell-kill race; clean on rerun.)
- **Cards mined:** `shopify-type-system`, `shopify-palette`.
