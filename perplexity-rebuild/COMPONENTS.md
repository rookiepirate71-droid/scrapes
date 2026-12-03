# Perplexity.ai teardown

- **Source:** https://www.perplexity.ai (scrape: `firecrawl-perplexity/dom/`, full-scroll dumps)
- **Rebuild:** `perplexity-rebuild/` — http://localhost:8441 (serve.js; `/static/` → `firecrawl-perplexity/assets/`)
- **Pages (10):** index (the actual search-app shell, h=900 app viewport — faithful), pro, enterprise, hub, about, careers, blog, comet, download (app shell), brand (app shell)
- **Stack:** SPA (`pplx-next-static-public.perplexity.ai` css cdn, `r2cdn`/`frontend-cdn` assets absolute). Marketing pages SSR'd; index/download/brand are the product app shell.
- **Type:** `pplxSerif` marketing display (48px/400 h1, 30px h2) + `pplxSans` UI; `data-answer-font` serif/sans toggle. See `perplexity-type-system`.
- **Color:** `#fcfcf9` warm paper light / `#100e12` dark (data-color-scheme).
- **LAZY-CSS BUG FIXED:** careers + hub rendered 3-4x too tall — accordion `grid-rows-[0fr]` rules live in route-lazy css chunks absent from SSR head. `_dump-css-live.js` per-page runtime css dumps (1.3MB each) → careers h=13,462 vs live 13,468 exact, text parity. Documented in site-rebuild-debugging.
- **Lift:** `_lift.js` (elevenlabs-derived), `_inject-reveal.js`, `overflow-x:clip`.
- **Verify:** 10 pages × {1440,390} — scrollWidth exact, heights match live/dumps.
- **Cards mined:** `perplexity-type-system`, `pplx-accordion-list`.
