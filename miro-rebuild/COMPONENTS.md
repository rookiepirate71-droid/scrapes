# Miro.com teardown

- **Source:** https://miro.com (scrapes: `firecrawl-miro/dom/`, 5 valid dumps via `_svc-scrape.js`)
- **Rebuild:** `miro-rebuild/` — http://localhost:8462 (serve.js)
- **Pages (5):** index (1.4MB DOM), pricing, templates (Miroverse), blog, about
  - `/solutions/`, `/use-cases/` returned prod 404 shells — dropped.
- **Stack:** **Framer-built** (same as framer.com) — all css inlined in `<style>` blocks, assets absolute on `framerusercontent.com` + `fonts.gstatic.com`. Zero local assets for main pages.
- **Nested app:** `/templates` (Miroverse) is a separate Next.js app under `/_miroverse-v2/` — fetched 43 assets via `_fetch-miroverse.js`; remaining 4 404s are URL-encoded `%5BbasePath%5D` JS chunk prefetch refs (scripts stripped anyway).
- **Type:** Apris 56px/400 + Roobert PRO + Inter; font-role vars `--ic-font-*`. See `miro-type-system`.
- **Color:** `#3859ff` blue on warm `#0d0c07`/`#fbfaf7` system. See `miro-palette`.
- **Verify:** 5 pages × {1440,390}px — scrollWidth exact after miroverse fetch; 2 broken imgs on about (dead on prod).
- **Cards mined:** `miro-type-system`, `miro-palette`.
