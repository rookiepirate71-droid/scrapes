# netlify.com teardown — localhost:8514

Production DOM lift, scripts PRESERVED (Astro ClientRouter + per-section
bundles hydrate cleanly).
7 pages: index, pricing, products, customers, about, blog, enterprise.

## Stack
- Astro on www.netlify.com — `/_astro/` hashed css/js/webp/woff2
- SystemiaVF + IBM Plex Mono
- OneTrust cookielaw banner (cdn.cookielaw.org — 403s datacenter fetches,
  benign local 404s)

## Fixes
- **fixScriptSrcs \x08 bug (fleet-wide)**: a literal backspace byte had
  replaced `\b` in `/<script\b/` across 26 _lift.js files — script srcs
  were never rewritten, so root-relative `/_astro/*.js` 404'd. Patched
  all 26 (byte 0x08 -> `\b`), re-lifted netlify. Sites whose verifies
  passed were unaffected (absolute CDN srcs or serve.js fallback routes).
- Scrape needed `_svc-scrape-dcl.js` (domcontentloaded) — networkidle
  never settles on netlify (persistent connections).
- Verified: 7 pages sw exact @1440/@390, zero non-tracker 404s.

## Mined cards
- `netlify-type-system` — Systemia flat-600, lh==size 1.0 everywhere
- `netlify-palette` — teal #32e6e2 + warm-gray ramp + --ntl-* tokens
