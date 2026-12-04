# Coda.io teardown

- **Source:** https://coda.io (scrapes: `firecrawl-coda/dom/`, 9 dumps → 6 kept)
- **Rebuild:** `coda-rebuild/` — http://localhost:8479 (serve.js)
- **Pages (6):** index, pricing, product, about, blog, enterprise
  - `/customers` → 404 shell ("Superhuman Docs | Page not found" — legacy domain remnant), `/docs` → login wall, `/welcome` → index duplicate. Dropped.
- **Stack:** custom webpack app; **every asset absolute on `cdn.coda.io`** (fonts/css/js) — zero local fetch needed, lift = strip scripts.
- **Fonts:** Calibre-R display + Super Sans/Mono/Serif VF + Tiempos Headline + Source Serif Pro + Hack + codaicons.
- **Type:** Calibre 72px/700/-0.045em + Super Sans 14px body. See `coda-type-system`.
- **Color:** warm paper `#fcfaf7` + ink `#141413` + doc-block accents (`#ee5a29`/`#bea1f5`/`#f8ad40`). See `coda-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 404s.
