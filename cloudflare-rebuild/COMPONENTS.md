# Cloudflare.com teardown

- **Source:** https://www.cloudflare.com (scrapes: `firecrawl-cloudflare/dom/`, 9 dumps)
- **Rebuild:** `cloudflare-rebuild/` — http://localhost:8455 (serve.js)
- **Pages (9):** index (7,012px), plans (7,011), products (5,794), case-studies, about (6,209), careers (6,233), press (4,623), zero-trust (11,388), ssl (5,589)
  - `/learning-center` = 404 page on prod — dropped.
  - svc-scrape networkidle never settles on CF (analytics long-poll) — all heavy pages via `_dump-live.js`.
- **Stack:** **Astro** (`/_astro/*.css` per-component). 85 phase1 + 7 phase2 assets fetched; `cf-assets.www.cloudflare.com` images (~324) left absolute.
- **Type:** STK Bureau Sans 56px/500/lh0.99/-0.025em + FT Kunst Grotesk + Apercu Mono Pro. See `cloudflare-type-system`.
- **Color:** orange `#ff5e1f` chrome + product hues (red/amber/green/blue) + `#262626` ink + `#f0e3de` peach. See `cloudflare-palette`.
- **Verify:** 9 pages × {1440,390}px — scrollWidth exact; heights match dumps.
- **Cards mined:** `cloudflare-type-system`, `cloudflare-palette`.
