# Render.com teardown

- **Source:** https://render.com (scrapes: `firecrawl-render/dom/`, 8 dumps → 6 kept)
- **Rebuild:** `render-rebuild/` — http://localhost:8483 (serve.js)
- **Pages (6):** index, pricing, docs, about, blog, customers
  - `/blueprints` → "Not Found", `/llms.txt` → text file. Dropped.
- **Stack:** Next.js `/_next/static/chunks/` turbopack names + `?dpl=` params (stripped on fetch). PP Neue Montreal + Roobert + PPNeueMontrealMono.
- **Type:** PP Neue Montreal 80px/**500**/-0.03em — medium weight display. See `render-type-system`.
- **Color:** `#6c35f5` violet + `#180d43` purple-black + `#009e7a` mint status. See `render-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken, only `/oc/cdn/*` OneTrust cookie-script 404 (prod endpoint).
