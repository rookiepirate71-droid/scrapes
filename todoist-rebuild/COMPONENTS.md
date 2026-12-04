# Todoist.com teardown

- **Source:** https://todoist.com (scrapes: `firecrawl-todoist/dom/`, 12 dumps → 7 kept)
- **Rebuild:** `todoist-rebuild/` — http://localhost:8481 (serve.js)
- **Pages (7):** index, pricing, customers, templates, features, integrations, teams
  - `/about`, `/ai`, `/blog`, `/product`, `/download`, `/alternatives/any-do` → all "Page not found" (~194KB shells) — Todoist restructured IA. Dropped.
- **Stack:** Astro `/_astro/` hashed css/js + `/_server-islands/` dynamic endpoints (404 locally — benign, content SSR'd). Fonts: Graphik + Caecilia serif + Inter + Shantell Sans.
- **Type:** Graphik 55px/600 + Caecilia serif accent. See `todoist-type-system`.
- **Color:** warm oklch paper + muted priority-label brights + pastel section tints. See `todoist-palette`.
- **Verify:** 7 pages × {1440,390}px — scrollWidth exact (1425 fixed container, 375 mobile), 0 broken images, only `/_server-islands/*` 404s (dynamic endpoints, prod-only).
