# CoreWeave.com teardown

- **Source:** https://www.coreweave.com (scrapes: `firecrawl-coreweave/dom/`, 8 dumps)
- **Rebuild:** `coreweave-rebuild/` — http://localhost:8454 (serve.js)
- **Pages (8):** index (12,353px), pricing (8,224), platform (6,063), products/coreweave-forge (10,530), case-studies (5,643), about-us (10,410), blog (22,508), careers (31,040)
- **Stack:** **Webflow** — `cdn.prod.website-files.com/62ba1fb86485b6d5029975c4/` + `cw-motion-kit` (lenis smooth scroll + cw-hovers/seams css on `cdn.coreweave.com`). Assets absolute, left as-is.
- **Redirect discovery:** `wandb.ai` 301s to `wandb.ai/site` which serves **this same CoreWeave Webflow site** (W&B acquired by CoreWeave). The earlier `firecrawl-wandb/` dumps are CoreWeave pages — kept as evidence, not rebuilt.
- **Type:** `arponasans` 84px/500/lh0.95/-0.03em + novel-mono-pro-condensed + Plus Jakarta Sans + Roboto Mono. See `coreweave-type-system`.
- **Color:** `#02030b` ink + `rgb(249,250,252)` paper + 5-blue gradient family `#0541e9→#3898ec` + cyan `#5ef5fa`. See `coreweave-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact; heights recorded (index 12,353 / careers 31,040 / blog 22,508).
- **Cards mined:** `coreweave-type-system`, `coreweave-palette`.
