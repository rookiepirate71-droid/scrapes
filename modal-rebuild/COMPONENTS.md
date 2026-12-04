# Modal.com teardown

- **Source:** https://modal.com (scrapes: `firecrawl-modal/dom/`, 11 dumps)
- **Rebuild:** `modal-rebuild/` — http://localhost:8450 (serve.js)
- **Pages (10):** index (10,669px), pricing (11,559), products/inference (8,602), products/platform (5,615), company (9,237), customers (6,966), docs (1,553 shell), examples (3,564), blog (4,107), changelog
  - `/careers` — SPA route rendered the Company page (duplicate dump), dropped.
  - `/about`, `/products/modal-sandbox` — 404 on prod.
- **Stack:** SvelteKit — `/_app/immutable/{chunks,assets}/`, per-component css files (8–19 links/page). All static, no runtime css dump needed.
- **Gotcha fixed:** `<link href="..." rel="stylesheet">` attribute order (href before rel) — lift regex assumed rel-first and produced unstyled pages. `_lift.js` now matches any-order link tags.
- **Assets:** 165 phase1 + 50 phase2 = 215 files, 3 benign fails.
- **Type:** ABC Diatype 60px/500 display + Fira Mono + DM Mono Rolled. See `modal-type-system`.
- **Color:** `rgb(24,24,24)` ground + lime `#7fee64` accent + `--semantic-*`/`--color-c-*`/`--color-raw-*` 3-layer tokens. See `modal-palette`.
- **Verify:** 10 pages × {1440,390}px — scrollWidth exact everywhere; heights: index 10,669 / pricing 11,559 / inference 8,602 / platform 5,615 / company 9,237 / customers 6,966 / docs 1,553 / examples 3,564 / blog 4,107 / changelog 5,820 (mobile heights larger due to stacked layout, sw still exact).
- **Cards mined:** `modal-type-system`, `modal-palette`.
