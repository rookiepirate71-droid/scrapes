# Raycast.com teardown

- **Source:** https://www.raycast.com (scrape: `firecrawl-raycast/dom/`, full-scroll dumps via `_dump-live.js` / `_batch-dump.js`)
- **Rebuild:** `raycast-rebuild/` — http://localhost:8435 (serve.js)
- **Pages (9):** index (16,032px tall — long animated product page), pricing, store, ai, changelog (37,780px — massive release-notes archive, 57k chars), teams, enterprise, blog, alternatives-alfred
  - `/download` triggers a real file download — dropped.
- **Stack:** Next.js App Router, `/_next/static/immutable/chunks/*.css` (many per-route css chunks), next/font `*_variable` classes on `<html>`. All styles static — no runtime.css needed.
- **Images:** `/_next/image?url=` optimizer for everything, incl. absolute `misc-assets.raycast.com` CDN URLs — serve.js proxies optimizer (200 verified).
- **Type:** Inter display **64px/600** on `rgb(7,8,10)`; Geist Mono + JetBrains Mono + Instrument Serif italic accents + VT323 pixel. See `raycast-font-stack`.
- **Color:** monochrome dark — `rgb(7,8,10)` canvas, pure white type, all saturation from product imagery. See `raycast-palette`.
- **Lift:** `raycast-rebuild/_lift.js` (resend-derived), `_fetch-assets.js` (197 assets, 0 fail), `_inject-reveal.js`.
- **Verify:** 9 pages × {1440,390} — scrollWidth exact, heights match dumps exactly, zero errors.
- **Cards mined:** `raycast-font-stack`, `raycast-palette`.
