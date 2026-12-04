# Railway.com teardown

- **Source:** https://railway.com (scrapes: `firecrawl-railway/dom/`, 7 dumps)
- **Rebuild:** `railway-rebuild/` — http://localhost:8457 (serve.js)
- **Pages (7):** index (12,484px), pricing (13,554), features (11,592), customers (5,939), about (8,261), careers (6,813), changelog (6,939)
  - `/blog` = 404 on prod (their blog lives elsewhere) — dropped.
- **Stack:** Vite build — `/assets/globals-*.css` + per-page css. 258 phase1 + 10 phase2 assets; 4 prod-dead illustration refs (faithful).
- **Layout note:** document scrollWidth = 1432px at 1440 viewport — site uses a fixed ~1432px container (prod-faithful, not a bug).
- **Type:** **IBM Plex Serif 54px/500** display on dark + Inter Tight/Inter + JetBrains Mono. See `railway-type-system`.
- **Color:** `#13111c` indigo-black + violet `#853bce` ramp + cream `#F9F3E9`. See `railway-palette`.
- **Verify:** 7 pages × {1440,390}px — heights match dumps, container-width scrollWidth consistent.
- **Cards mined:** `railway-type-system`, `railway-palette`.
