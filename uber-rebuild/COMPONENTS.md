# uber.com — teardown notes

Rebuild: `uber-rebuild/` on :8505. 8 pages: index, ride, business, deliver, about, blog, reserve (+us-en-* naming).
(`/careers`, `/gift-cards` are 47-element shells — dropped.)

## Stack
- `tb-static.uber.com/prod/` CDN (578 refs) + root-relative `/_static/` hashed assets on www.uber.com
- DAM assets embedded as `&quot;`-escaped JSON in page data — fetch truncates at entity boundaries
- Scripts kept verbatim

## Bugs fixed
- addAbs glued `&quot;,&quot;subType&quot;...` JSON tails onto image URLs → mass 401s; now splits at `&quot;/&#34;/&#x22;` → 160 assets recovered
- _verify page names: lift emits `us-en-ride.html` etc (nested path flattened) — verify list updated
- Remaining 404s: prod API calls (/bootstrap.json, /api/getCurrentUser) — benign

## Verification
- 8 pages @1440: heights match dumps except index/ride ~+15% (footer renders full 1013px — dump's scrollHeight under-reported; content identical); sw exact everywhere; @390 sw exact

## Design mined
- `uber-type-system`: UberMove 52px/700 + UberMoveText 18px/500 proprietary duo
- `uber-palette`: strictest monochrome — neutral grays + #111 CTA, zero chromatic chrome
