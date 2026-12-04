# Trigger.dev teardown

- **Source:** https://trigger.dev (scrapes: `firecrawl-trigger/dom/`, 11 dumps → 8 kept)
- **Rebuild:** `trigger-rebuild/` — http://localhost:8475 (serve.js)
- **Pages (8):** index, pricing, docs, blog, customers, enterprise, changelog, github
  - `/about`, `/templates`, `/product/run-latency` → 20KB SPA shells, dropped.
- **Stack:** Vite SPA, `/assets/` hashed chunks (js+css+fonts co-located), Tailwind v4 `@theme` tokens. `/docs` is a nested Next.js app at `/docs/_next/` — fetched via same asset pass (css url() phase needed per-file base resolution: `_fetch-css-urls.js`).
- **Type:** Satoshi-Variable 60px/600 display + Geist body + Geist Mono. See `trigger-type-system`.
- **Color:** charcoal `#121317` + volt `#a8ff53`, dual-theme `--color-app-*` pairs. See `trigger-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 unexpected 404s (1 benign external camo.githubusercontent.com badge on github.html).

## Lift notes

- `_fetch-assets.js`: 388 refs (`/assets|blog|changelog|docs|_next|...` whitelist), 0 fails. **Double-nesting quirk**: refs like `/assets/x.woff2` save to `assets/assets/x.woff2` because `path.join(ASSETS, "/assets/x")` keeps the leading segment — consistent with serve.js lookup, harmless.
- `_fetch-more.js` / `_fetch-lw.js` / `_fetch-remaining.js`: image dirs outside the whitelist (`/patterns`, `/tech-stack`, `/customers`, `/launchweeks`, `/testimonials`) needed dedicated passes — whitelist approach misses content dirs; consider a catch-all extension regex next time.
- `/api/og/*` are dynamic OG-image endpoints — fetched 5 unique URLs, saved as `api/og/ogN.png`, **rewrote srcs in blog.html** (`?` illegal in Windows filenames).
- `_verify.js` page list renamed manually after lift produced `trigger_dev_*.html` names.
