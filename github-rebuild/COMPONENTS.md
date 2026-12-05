# github.com teardown — localhost:8513

Production DOM lift, scripts PRESERVED (React/Primer bundles hydrate the
lifted DOM cleanly — zero error-boundary wipes).
9 pages: index, features, pricing, security, enterprise, customer-stories,
open-source, about, resources.

## Stack
- Primer design system + React on github.githubassets.com/assets/
  (hashed react-*.js, global-*.css, site-*.css, customer-stories-*.css)
- Mona Sans VF woff2 (wdth+wght+opsz axes) + Mona Sans Mono
- Media: images.ctfassets.net + videos.ctfassets.net (Contentful),
  avatars.githubusercontent.com, github-cloud.s3.amazonaws.com
- Theme matrix: light/dark × high-contrast × colorblind × tritanopia css
  all shipped; pages default light via data-color-mode

## Fixes
- Contentful URLs live inside embedded JSON as protocol-relative
  `//images.ctfassets.net/...` — missed by the https?:// grab; backfilled
  all 85 via _backfill-ctf.js (regex over all DOMs incl JSON blobs)
- git stash scripts pattern kept verbatim — hydration works, no strips
- Verified: 9 pages sw exact @1440/@390, zero localhost 404s, heights
  plausible vs dumps (JS-settled). Only external 404: MS OneCollector
  telemetry (benign).

## Mined cards
- `github-type-system` — Mona Sans VF 3-axis, fractional 440/460/480
- `github-palette` — #0969da blue + green-cast gray ramp + theme matrix
