# Anthropic.com + Claude.com teardown

- **Source:** anthropic.com marketing pages + claude.com product pages (scrape: `firecrawl-anthropic/dom/`, full-scroll dumps)
- **Rebuild:** `anthropic-rebuild/` — http://localhost:8436 (serve.js)
- **Pages (9):** index, pricing, product, customers, company, careers, news, research, safety
  - `/claude` redirected to `/product` (identical DOM) — dropped.
- **KEY FINDING — cross-domain split:** `anthropic.com/{pricing,product,customers}` 302→ **claude.com** same paths. Dumps captured post-redirect claude.com DOMs whose `/_next/static/chunks/*` hashes 404 on anthropic.com but 200 on claude.com. Fix: fetched all missing chunks from `claude.com` into the same assets tree (content-hash filenames = no collisions). 135 assets recovered.
- **Stack:** Next.js `/_next/static/chunks/` (classic, like supabase) + `/_next/static/media/` fonts. Two apps share the path scheme — anthropic.com pages and claude.com pages coexist in one rebuild.
- **Type:** 3 custom families — Anthropic Serif (display, 40.78px/400), Anthropic Sans (body), Anthropic Mono — each Roman+Italic. See `anthropic-type-system`.
- **Color:** warm paper `rgb(250,249,245)` + ink `rgb(20,20,19)`, fixed 1425px container (`--site-header-width`). See `anthropic-palette`.
- **Lift:** `_lift.js` (supabase-derived), `_fetch-assets.js` + one-off claude.com backfill (`/tmp/fetch-claude.js`), `_inject-reveal.js`.
- **Verify:** 9 pages × {1440,390} — anthropic.com pages `sw:1425` (fixed container, matches prod), claude.com pages `sw:1440`; heights match dumps; zero errors.
- **Cards mined:** `anthropic-type-system`, `anthropic-palette`.
