# X.ai teardown

- **Source:** https://x.ai (scrapes: `firecrawl-xai/dom/`, 7 dumps). x.ai now brands as "SpaceX Super Intelligence"; grok product pages live under the same domain.
- **Rebuild:** `xai-rebuild/` — http://localhost:8451 (serve.js)
- **Pages (7):** index (4,032px), api (6,583), grok (10,212), careers (4,080), news (4,728), about (4,032), pricing (4,904)
- **Stack:** TWO Next.js apps on one domain:
  - Marketing pages: `/_next/static/chunks/` (dpl `9c88709…`)
  - Grok pages (api/grok/pricing): `/grok-marketing-site/_next/static/chunks/` (dpl `549b420…`) — **x.ai 308-redirects these assets to spacexsi.com which 404s them** (dead deploy). Fixed by fetching all 97 assets + 4 css url() refs from `grok.com` (which serves the same app) into the shared assets tree.
- **Assets:** 185 phase1 (87 ok on x.ai) + 97 grok backfill + 63+4 css refs.
- **Type:** XVF variable + **CursorGothic/CursorDisplay files** (Cursor's licensed faces shipped on x.ai!) + GeistMono + KaTeX. Headlines max **32px/500** — most restrained type scale in the library. See `xai-type-system`.
- **Color:** `#f4f5f6` ground, pure b/w ink, Grok orange `#ff6309` sole accent, `ash`/`basalt` named grays. See `xai-palette`.
- **Verify:** 7 pages × {1440,390}px — scrollWidth exact everywhere, zero errors.
- **Cards mined:** `xai-type-system`, `xai-palette`.
