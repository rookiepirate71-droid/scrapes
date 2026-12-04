# squareup.com — teardown notes

Rebuild: `square-rebuild/` on :8503. 7 pages: index, pricing, point-of-sale, online-checkout, invoices, hardware, appointments.
(`/business-banking`, `/custom` dumped 16-element shells — dropped.)

## Stack
- **SvelteKit** (`_svelte/_app/immutable/`) on `pw-renderer-production-c.squarecdn.com` — css/js all CDN-hosted
- Contentful: `images.ctfassets.net` (space 2d5q1td6cyxq) + `videos.ctfassets.net`
- squarecdn family: pw-renderer (app), pwt (tag/web-components), pw-assets (video), sales-bridge + martech (embeds)
- Fonts: Exact Block, Square Sans Display/Text VF, Cash Sans + Mono — all on pw-renderer/fonts/
- Scripts kept verbatim — hydration works

## Bugs fixed
- serve.js sed `,()=>` break again (same as dropbox — watch for it)
- ~20 ctfassets `?fm=avif/webp` variant jobs transiently 404'd but sibling variants wrote the file → missing-check confirmed 0 missing; manually backfilled 6 stragglers (pricing thumbs + checkout shape/mp4)
- Remaining 404s are prod API calls from kept scripts (/tracking.json, /detect_country.json, /mp/status, munchkin) — benign

## Verification
- 7 pages × {1440,390}: heights match dumps (pricing 8208 exact, others within ~4%); sw exact everywhere; zero asset 404s after backfill

## Design mined
- `square-type-system`: Exact Block 72px/400 word-split hero + Square Sans VF + Cash Sans — 5 families strict roles
- `square-palette`: #000/#fff ping-pong + #006aff + #0bb634
