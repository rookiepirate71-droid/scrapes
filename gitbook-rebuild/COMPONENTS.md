# GitBook.com teardown

- **Source:** https://www.gitbook.com (scrapes: `firecrawl-gitbook/dom/`, 8 dumps, all real)
- **Rebuild:** `gitbook-rebuild/` — http://localhost:8478 (serve.js)
- **Pages (8):** index, pricing, customers, about, blog, features, docs, enterprise
- **Stack:** **Framer** — all CSS inlined in `<style data-framer-css-ssr-minified>` (48 style blocks, ~1MB html), fonts/images absolute on framerusercontent + gitbook CDNs. Zero local assets; lift = carry head + strip scripts (sanity `_lift.js` works as-is).
- **Type:** General Sans Variable Bold 90px/700 display + General Sans 18px/500 body + mono trio for code. See `gitbook-type-system`.
- **Color:** `#fe551b` orange on warm stone paper + categorical section brights. See `gitbook-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, **0 broken images, 0 404s** — cleanest lift yet (no assets to miss).
