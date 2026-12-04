# Sentry.io teardown

- **Source:** https://sentry.io (scrapes: `firecrawl-sentry/dom/`, 5 valid dumps via `_svc-scrape.js`)
- **Rebuild:** `sentry-rebuild/` — http://localhost:8463 (serve.js)
- **Pages (5):** index (532KB), pricing (1MB), customers, about, security
  - `/platform`, `/blog` → auth login wall dumps; `/for`, `/solutions` → prod 404s. Dropped.
- **Stack:** **Astro** (`/_astro/` per-component css + `?dpl=` deploy-protection params) + Vercel image optimizer (`/_vercel/image?url=_astro%2F...`).
- **Incidents fixed:**
  - `?dpl=` params — fetch strips query, bare content-hash paths work; transient 404s on first pass resolved on re-run.
  - `/_vercel/image` refs encode asset paths inside `url=` params — fetch-assets never saw them; backfilled 13 via dedicated pass, added serve.js route that decodes `url=` → local asset.
  - 2 `_astro` images 404'd transiently — refetched directly.
- **Type:** Dammit Sans 88px/700 display + Rubik body on dark. See `sentry-type-system`.
- **Color:** syntax-theme palette (`#f97583`/`#9ecbff`/`#b392f0`/`#85e89d`/`#c2ef4e`) on `#1f1633` purple-black. See `sentry-palette`.
- **Verify:** 5 pages × {1440,390}px — scrollWidth exact, 0 broken, 0 404s, 0 errors.
- **Cards mined:** `sentry-type-system`, `sentry-palette`.
