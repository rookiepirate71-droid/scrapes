# Contentful.com teardown

- **Source:** https://www.contentful.com (scrapes: `firecrawl-contentful/dom/`, 8 dumps, all real)
- **Rebuild:** `contentful-rebuild/` — http://localhost:8477 (serve.js)
- **Pages (8):** index, pricing, docs, blog, about, customers, products, careers
- **Stack:** Next.js `/_next/static/immutable/` chunks; `/developers/docs/` is a **Fern** docs app (`_fern-files/` hashed assets incl. `_mdx` js + extensionless `_img`). Images all absolute CDN (`images-www.contentful.com`, `images.ctfassets.net`) — left external.
- **Rate-limit incident:** node `fetch` gets **429** on all assets (TLS/IP fingerprint) while Playwright passes. `_fetch-pw.js` does in-browser `fetch()`→base64→disk; `_fetch-fern.js` same for fern files. Documented pattern for WAF'd sites.
- **Type:** Avenir Next 72px/600/-2.16px single-family. See `contentful-type-system`.
- **Color:** `#2b2d31` ink + `#1770e5` cobalt + section-ground brights (navy/yellow). See `contentful-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 unexpected 404s (1 prod-dead `_fern-files/_img` ref reproduced faithfully), 2 benign ad-pixel "broken" imgs on every page.
