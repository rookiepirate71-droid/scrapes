# mailchimp.com — teardown notes

Rebuild: `mailchimp-rebuild/` on :8501. 7 pages: index, pricing, features, about, careers, blog, integrations.
(`/resources`, `/customer-stories`, `/send-time-optimization`, `/products` all dump the same redirect shell — dropped.)

## Stack
- Intuit "Plums" CMS frontend: css at `mailchimp.com/release/plums/cxp/css/` (common + critical + per-module less-compiled css)
- Content: Contentful — `images.ctfassets.net` (space yzco4xsimv0y) + `mailchimp.com/ctf/images/` proxy
- AEM assets: `digitalasset.intuit.com/render/content/dam/intuit/mc-fe/`
- Fonts on `mailchimp.com/cdn/product/fonts/mailchimp/`: **Means** (display), **Tally** (labels), Graphik fallback
- Scripts kept verbatim (prod CDN) — hydration works

## Bugs fixed
- `_fetch-assets.js` baseHost was still `www.squarespace.com` after port → root-relative `/release/` css fetched from wrong host (404s); fixed
- PREFIX needed `/release/` added (plums css lives there, not /assets/)
- Index `body{position:fixed}` inline style baked into dump (mid-transition capture) → collapsed scrollHeight to 844; `body{position:static!important}` override → h=5848 exact
- Protocol-relative third-party trackers (`//siteimproveanalytics.com` etc.) mangle into `mailchimp.com//host/...` 404s — benign

## Verification
- 7 pages × {1440,390}: sw exact everywhere; heights match dumps (pricing 6615, features 8383, blog 9159, careers 3318, integrations 3312, index 5848 all exact)

## Design mined
- `mailchimp-type-system`: Means Web 64px/400 + Tally 23px, flat weight 400
- `mailchimp-palette`: #ffe01b Cavendish + #231e15 warm ink + ~30-color named categorical bg system with auto fg-flip
