# Cursor.com teardown

- **Source:** https://cursor.com (scrape: `firecrawl-cursor/dom/`, 10 dumps)
- **Rebuild:** `cursor-rebuild/` — http://localhost:8443 (serve.js)
- **Pages (7 kept):** index (9,047px), pricing, download, blog, changelog (10,182px), careers, enterprise
  - `/features` → index, `/docs` → docs.grok.com, `/about` thin — dropped.
  - **`/pricing` 308-redirects to grok.com/pricing** — lifted faithfully as the Grok page (grok-com classes, EB Garamond + Lato). Kept because it's what cursor.com/pricing serves; excluded from card mining.
- **Stack:** Next.js under **`/marketing-static/_next/static/immutable/` prefix** (not `/_next/`) — `_fetch-assets.js` regexes + serve.js route both keyed on that prefix. `/_next/image` optimizer proxied.
- **Lazy-css bug (same family as perplexity):** pricing rendered 7,051px vs live 4,904 — grid/flex utility rules lived in route-lazy chunks absent from SSR. Fix: `_dump-css-live.js` → `runtime-pricing.css` (498KB) injected into pricing.html only. Post-fix h=4,932 vs live 4,904, text exact (4,668 chars). Mobile 390: h=8,433 **exact**, t=4,374 exact.
- **Type:** CursorGothic single family + "CursorGothic Fallback" metric fallback + Berkeley Mono + KaTeX suite (100 @font-face). h1 36px/400/0.08px. See `cursor-type-system`.
- **Color:** warm paper `#f7f7f4` + warm ink `#26251e`; all borders/secondary text via `color-mix(in oklab, #26251e N%, transparent)` (2.5–60%). See `cursor-palette`.
- **Verify:** 7 pages × {1440,390} — scrollWidth exact everywhere; heights match live within ~30px (changelog needed scroll-before-measure: 9,941 un-scrolled vs 10,182 live — `content-visibility` under-report, same as elevenlabs).
- **Cards mined:** `cursor-type-system`, `cursor-palette`.
