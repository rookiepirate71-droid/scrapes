# zendesk.com — teardown notes

Rebuild: `zendesk-rebuild/` on :8500. 8 pages: index, pricing, service, about, careers, customers, blog, enterprise.

## Stack
- Next.js app on `web-assets.zendesk.com/web-assets/_next/` (141 chunks fetched; serve.js `/web-assets/` mount maps to that CDN path)
- Media: cloudfront hosts `d16cvnquvjw7pr`, `d1eipm3vz40hy0` (contains a 50MB customer-story PNG — GitHub warned, under limit), `d26a57ydsghvgx`, `zendesk.scene7.com` (Scene7 image CDN), `static.zdassets.com`
- Per-page `runtime-*.css` dumps (`_runtime-css.js`) linked last — Next.js injects route css at runtime
- Scripts kept verbatim (prod CDN URLs) — hydration works, accordions/menus live

## Verification
- 8 pages × {1440,390}: scrollWidth exact everywhere
- Remaining 404s benign: `/scripts/adobe-websdk.js`, clearbit tag, analytics beacons

## Design mined
- `zendesk-type-system`: Vanilla Sans everywhere, weight FLAT 500 across 68/42/26px; Sharp Sans + Proxima Nova + League Mono in font manifest but marketing pages render Vanilla only; body 14px
- `zendesk-palette`: #d1f470 lime CTA (2024 rebrand) + #17494d deep teal + #3860be cobalt + warm off-white paper
