# Netlify.com teardown

- **Source:** https://www.netlify.com (scrapes: `firecrawl-netlify/dom/`, 8 dumps via `_dump-live.js` — svc-scrape networkidle never settles)
- **Rebuild:** `netlify-rebuild/` — http://localhost:8456 (serve.js)
- **Pages (8):** index (7,644px — exact live match), pricing (10,022), products (8,473), customers (6,572), blog (4,122), about (6,764), careers (7,553), security (6,926)
- **Stack:** **Astro** post-rebrand — `/_astro/*.css` per-component (RebrandLayout/RebrandHeader/PromptSection...), Preact islands. 277 phase1 + 13 phase2 assets, 1 benign fail (`/analytics.min.js` ad-tracker path).
- **Type:** Systemia 80px/600/-0.04em display + **IBM Plex Mono 12px h2 labels** + Instrument Sans/Figtree + Martian Mono. See `netlify-type-system`.
- **Color:** teal `#05bdba` + deep teal `#0c2a2a` + warm paper `rgb(247,246,244)` + mint tints. See `netlify-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, heights match dumps (1 benign pageerror on security@390).
- **Cards mined:** `netlify-type-system`, `netlify-palette`.
