# Cohere.com teardown

- **Source:** https://cohere.com (scrape: `firecrawl-cohere/dom/`, 8 dumps)
- **Rebuild:** `cohere-rebuild/` — http://localhost:8448 (serve.js)
- **Pages (7):** index (8,633px), pricing (6,818), blog (7,244), careers (5,958), about (9,891), customers (3,495), research (9,984)
  - `docs.cohere.com` = h=900 app shell — dropped.
- **Stack:** Next.js App Router Turbopack `/_next/static/immutable/chunks/` — standard family.
- **Assets:** 56/78 phase1 (22 fails = stale-deploy JS chunks, benign), **+107 media files** — all fonts/images live behind css `url(../media/...)` relative to chunks dir; needed `_fetch-css-urls.js` which resolves url() against each css file's own directory (posthog/hf phase2 assumed root — wrong for `../` paths).
- **Type:** FIVE custom Cohere families (Unica77, CohereText, CohereHeadline, CohereColor COLR font, CohereIcon, CohereMono) all at **weight 400** + Inter + KaTeX. See `cohere-type-system`.
- **Color:** white + `#17171c` ink + coral `#ff7759` + blue `#4c6ee6` + lilac `#d18ee2`/`#7670c5`/`#9b60aa`. See `cohere-palette`.
- **Verify:** 7 pages × {1440,390} — desktop heights match dumps (research +44px reveal-timing noise), scrollWidth exact. Remaining 404s are all dead-on-prod JS chunk preloads.
- **Cards mined:** `cohere-type-system`, `cohere-palette`.
