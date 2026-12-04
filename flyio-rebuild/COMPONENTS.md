# Fly.io teardown

- **Source:** https://fly.io (scrapes: `firecrawl-flyio/dom/`, 8 dumps → 7 kept)
- **Rebuild:** `flyio-rebuild/` — http://localhost:8484 (serve.js)
- **Pages (7):** index, pricing, docs, about, blog, customers, launch
  - `/accel` → 404. Dropped.
- **Stack:** **Phoenix LiveView + esbuild** — `/phx/` assets with `?vsn=d` cache-bust; only non-JS-framework site mined. `/docs` + `/launch` are Mintlify apps on `docs.fly.io/_mintlify/` + `fly-io.mintlify.site` API; `/blog`+`/customers` are Ghost (`/stylesheets/tailwind.css`, `/blog/*/assets/*`, `/customer-stories/*`).
- **Type:** Mackinac serif 52px/500 display + Fricolage Grotesque **325** body + Fragment Mono. See `flyio-type-system`.
- **Color:** violet ink `#281950` at 75% alpha + `#191034` violet-blacks + pastel washes. See `flyio-palette`.
- **Verify:** 7 pages × {1440,390}px — scrollWidth exact, 0 broken; only prod-404 `/assets/fonts/mackinac-*` refs (real fonts live at `/phx/ui/fonts/`).
