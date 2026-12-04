# Replicate.com teardown

- **Source:** https://replicate.com (scrape: `firecrawl-replicate/dom/`, 7 dumps)
- **Rebuild:** `replicate-rebuild/` — http://localhost:8449 (serve.js)
- **Pages (7):** index (7,867px), pricing (3,904), explore (6,734), docs, blog (25,012px archive), about (1,347), collections (4,780)
  - `/changelog` — empty dump via both scrapers, dropped.
  - `/blog` via service-scrape (no scroll) — SSR contains full archive; live page is too heavy for headless domcontentloaded (90s timeout). Local renders the complete SSR'd 25k px archive.
- **Stack:** Next.js `/_next/static/` chunks (css:1-3/page — all static, no lazy-css issues).
- **Assets:** 131 + 22 = 153 files, 0 failures.
- **Type:** rb-freigeist-neue **128px/700** display + basier-square + jetbrains-mono. See `replicate-type-system`.
- **Color:** white + #202020 + #2563eb blue + #ffe629 yellow + categorical output brights. See `replicate-palette`.
- **Verify:** 7 pages × {1440,390} — desktop heights match dumps (±24px), scrollWidth exact.
- **Cards mined:** `replicate-type-system`, `replicate-palette`.
