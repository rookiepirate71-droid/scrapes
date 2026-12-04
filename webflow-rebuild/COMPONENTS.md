# Webflow.com teardown

- **Source:** https://webflow.com (scrapes: `firecrawl-webflow/dom/`, 9 dumps)
- **Rebuild:** `webflow-rebuild/` — http://localhost:8458 (serve.js)
- **Pages (9):** index (7,628px — exact), pricing (8,276), platform (8,968), feature/design (16,060), customers (5,211), blog (7,618), about (7,342), careers (8,193), enterprise (12,614)
  - `/product` = 404 on prod (IA changed to /feature/* pages) — dropped.
- **Stack:** **Webflow on itself** — `cdn.prod.website-files.com/686294e263eb7e215bd232f7/` + marketo forms css + swiper. All assets absolute, left as-is.
- **Type:** WF Visual Sans Variable 80px/600/**-0.01em** (shallowest tracking in library) + Inconsolata. See `webflow-type-system`.
- **Color:** `#080808` ink + `#146ef5` blue chrome + illustration rainbow (`#ff6b00`/`#ed52cb`/`#7a3dff`…) quarantined to product art. See `webflow-palette`.
- **Verify:** 9 pages × {1440,390}px — scrollWidth exact (index sw=1425 = fixed container, prod-faithful), heights match dumps.
- **Cards mined:** `webflow-type-system`, `webflow-palette`.
