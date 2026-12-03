# Ramp.com teardown

- **Source:** https://ramp.com (scrape: `firecrawl-ramp/dom/`)
- **Rebuild:** `ramp-rebuild/` — http://localhost:8438 (serve.js)
- **Pages (10):** index (13,798px), pricing, corporate-cards, expense-management, accounts-payable (12,326px, 13k elements — huge comparison table), business-banking, about-us, customers, careers, blog
- **SCRAPE NOTES:**
  - `/products/*` URLs are DEAD — ramp restructured; real IA is `/corporate-cards`, `/expense-management`, `/accounts-payable`, `/business-banking`, `/about-us` (discovered from index nav).
  - First dumps of product/about pages captured only the **cookie-consent wall** (identical 786-element shells). `_dump-live-consent.js` (consent-click + localStorage preseed) still failed — the :3003 playwright-service scrape got real content for the corrected URLs anyway. Lesson: identical element counts across different URLs = consent/redirect shell, not content.
  - srcset `-N` suffix false-404s in asset fetch are cosmetic (descriptors glued to filename); base files all fetched.
- **Stack:** Next.js `/_next/static/immutable/chunks/` — Vercel/Raycast/OpenAI family. `<html lang="en-us" class="antialiased" data-supports-dsd>`.
- **Type:** single family **Lausanne** (Pangram Pangram), everything weight 400, h1 64px/400. IBM Plex Sans JP for JP surfaces, Material Icons for glyphs. See `ramp-type-system`.
- **Color:** `lab()` space — `lab(100 0 0)` paper-white, `lab(2.84 0.37 0.97)` warm ink. See `ramp-lab-tokens`.
- **Lift:** `_lift.js` (openai-derived), `_fetch-assets.js` (213 ok, 12 cosmetic srcset fails), `_inject-reveal.js`.
- **Verify:** 10 pages × {1440,390} — scrollWidth exact, heights match dumps, zero errors.
- **Cards mined:** `ramp-type-system`, `ramp-lab-tokens`.
