# Cal.com teardown

- **Source:** https://cal.com (scrapes: `firecrawl-cal/dom/`, 8 dumps → 6 kept)
- **Rebuild:** `cal-rebuild/` — http://localhost:8470 (serve.js)
- **Pages (6):** index, pricing, enterprise, about, blog, ai
  - `/api`, `/custom-domains` → prod 404 shells, dropped.
- **Stack:** Next.js **Turbopack** under `/_site/_next/` prefix (like cursor's marketing-static), `?dpl=` skew params (stripped at fetch). Only **3 css chunks** — most styling utility-driven.
- **Images:** `/_site/_next/image?url=` optimizer — serve.js decodes `url=` param → local `assets/` (local `/landing/*` paths) or `assets/_proxy/<host>/<path>` (app.cal.com/cal.com avatar URLs). Plus direct `/landing/`,`/media/` refs caught by `_fetch-direct.js` phase3.
- **Type:** calSans VF single family, h1 80px/700, h2 56px/700; OS fonts (`--font-hp-mac/-win`) for product mockups. See `cal-type-system`.
- **Color:** lab() zinc neutrals + warm orange `#e8602a/#cc4510` accent. See `cal-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken images, 0 404s, 0 errors.

## Lift notes

- `_svc-scrape.js` (networkidle variant) captured all 8 pages cleanly — cal.com doesn't CF-block.
- `_fetch-assets.js`: phase1 `/_site/_next/static/*` (62) + decoded image?url= sources (318) = 380 files, 0 fails. `_fetch-direct.js` added 100 direct `/landing|/media` refs after first verify showed ~30 404s/page.
- Serve route order matters: `/_site/_next/image` must be matched BEFORE the static fallback (path has no file extension).
