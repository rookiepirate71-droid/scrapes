# Together.ai teardown

- **Source:** https://www.together.ai (scrapes: `firecrawl-together/dom/`, 8 dumps)
- **Rebuild:** `together-rebuild/` — http://localhost:8453 (serve.js)
- **Pages (8):** index (6,466px), pricing (11,656 — exact live match), models (4,811 — exact), blog (6,252), about (5,129), customers (5,913), docs (900 SPA shell — faithful), careers (7,102)
  - `/pricing` and `/models` timed out on service-scrape networkidle — captured via `_dump-live.js`.
- **Stack:** **Webflow** (`cdn.prod.website-files.com`, `webflow.shared.*.min.css`, swiper + prism cdn css). ~1,545 absolute CDN asset refs — left absolute (elevenlabs precedent); no local asset fetch.
- **Lift:** strip scripts only; Webflow interactions.js doesn't run so scroll animations freeze at final state via `_reveal.js`.
- **Type:** custom **"The Future"** 64px/500/-0.03em + "The Future Mono" + PP Neue Montreal Mono. See `togetherai-type-system`.
- **Color:** white/black + blue `#0f6fff` + orange `#fc4c02` + purple/cyan ramps, deep `#010120`. See `togetherai-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, heights match dumps.
- **Cards mined:** `togetherai-type-system`, `togetherai-palette`.
