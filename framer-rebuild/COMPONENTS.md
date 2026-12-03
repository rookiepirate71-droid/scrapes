# Framer.com teardown

- **Source:** https://www.framer.com (scrape: `firecrawl-framer/dom/`, full-scroll dumps)
- **Rebuild:** `framer-rebuild/` — http://localhost:8440 (serve.js)
- **Pages (9):** index (12,411px), pricing, ai, marketplace, customers, about, careers, blog, enterprise
  - `/templates` redirected to `/marketplace/templates/` (dup dropped). Marketplace is the Framer Marketplace app shell — canvas-width 1608px desktop app, clipped locally.
- **Stack:** THE site is built WITH Framer — **505KB of generated CSS inlined in `<style>` blocks** (no stylesheet links at all), 383 `@font-face` rules, all assets on `framerusercontent.com` + Google Fonts (absolute). Lift = strip scripts only, same as elevenlabs.
- **Type:** GT Walsheim Medium display (h1 54px/500, h2 44px/500) + satellite fonts for template demos (EB Garamond, Geist, Inter Tight, Lato, Mona Sans, JetBrains Mono, VT323). See `framer-type-system`.
- **Color:** pure `#000` body, transparent sections, white type. See `framer-dark-canvas`.
- **Lift:** `_lift.js` (elevenlabs-derived), `_inject-reveal.js`, `overflow-x:clip` (fixed pricing sw:620, ai sw:406, marketplace sw:1608 at 390px).
- **Verify:** 9 pages × {1440,390} — scrollWidth exact post-clip, heights match dumps, zero errors.
- **Cards mined:** `framer-type-system`, `framer-dark-canvas`.
