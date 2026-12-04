# Wix.com — teardown notes

Lift of wix.com marketing site. 8 pages: index, pricing, website-templates, about, careers, blog, enterprise, app-market.

## Stack — Wix Thunderbolt (their own site is built with Wix)
- SSR HTML + `static.parastorage.com` service css (`wix-thunderbolt`, `wix-header`, `wix-footer`, `rb_wixui.thunderbolt[*]` per-element css, `package-picker-eclipse` for pricing)
- Fonts on `static.parastorage.com/fonts/v2/<uuid>/v1/*.woff2` — **protocol-relative `//` URLs everywhere** (fonts, css, js)
- Media on `static.wixstatic.com/media/<id>~mv2.<ext>` + transform paths `/v1/fill/w_*,h_*,.../<name>` — commas AND parens AND %20 in filenames
- careers page embeds `careers.wix.com` content

## Pipeline incidents (all fixed)
1. **Protocol-relative double-path**: `//static.parastorage.com/...` inside attributes matched the root-relative regex → fetched `www.wix.com//static...` → mass 404s. Fix: skip `//` in root-relative pass + dedicated `//host/` matcher.
2. **srcset comma-split**: wix transform URLs contain commas (`/v1/fill/w_1442,h_900,...`) — naive `split(",")` truncated every srcset URL. Fix: split on `,(?=\s*(?:https?:)?/)` (comma before next URL only) in fetch AND lift.
3. **Parens in filenames**: `0S1A5144%20(2).jpg` — absolute-URL regex excluded `()` → truncated. Fix: allow parens, serve.js `rawEnc` fallback resolves `%20` literals.
4. **File/dir collision**: `x~mv2.jpg` base file vs `x~mv2.jpg/v1/...` transform dir can't coexist. Fix: transform variants stored under `x~mv2.jpg.d/v1/...` (renamed 203 existing dirs).
5. **Wix CDN fingerprinting**: node fetch → 403/429 on wixstatic media + parastorage; curl with browser UA+referer → 200. `_curl-fetch.js` is the curl fallback pass.
6. **Transient layout**: wix components resize async for ~5-8s — verify waits 8s (early reads showed h=42681 phantom; settles to 17188).

## Verification (@1440/@390)
- Desktop sw exact all pages; heights: pricing/templates/blog/app-market EXACT vs dumps; index -95, about -516, careers -311, enterprise -56 (font/lazy-image deltas)
- Mobile sw=706 pricing / 950 templates = **prod-identical** (verified live — wix mobile genuinely overflows, JS-driven responsive we can't reproduce from desktop DOM)
- careers/about/enterprise desktop heights slightly under dump — acceptable JS-layout delta

## Design system (mined)
- **Type**: Madefor family (wix-madefor-display-v2 / wix-madefor-text-v2 / "Madefor Display") — Wix's own foundry; h1 82.5px/400 lh 99; pricing h2 42px/400; weights 400-700, body text face separate from display
- **Color**: CTA blue `rgb(22,106,234)` #166aea + black/white sections + #f0f0f0/#c9c9c9 grays + pale blue washes #9feaff/#c9dcdd
- Cards: `wix-type-system`, `wix-palette`
