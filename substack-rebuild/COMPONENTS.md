# Substack.com teardown

- **Source:** https://substack.com (scrapes: `firecrawl-substack/dom/`, 8 dumps via `_svc-scrape.js`)
- **Rebuild:** `substack-rebuild/` — http://localhost:8460 (serve.js)
- **Pages (8):** index, pricing, features, discover, brand, blog, about, subscribe
- **Stack:** webpack-era bundle on `substackcdn.com` — all css/js absolute CDN, zero local assets needed (ElevenLabs pattern). Lift = carry head + strip scripts.
- **Type:** Spectral serif body 19px + system-ui chrome + Cahuenga display. See `substack-type-system`.
- **Color:** grayscale warm ramp + single `#ff6719` orange. See `substack-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 404s, 0 errors.
- **Cards mined:** `substack-type-system`, `substack-palette`.
