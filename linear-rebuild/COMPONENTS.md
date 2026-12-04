# linear.app teardown — localhost:8509

Production DOM lift, scripts kept. 17 pages: index, pricing, customers,
method, careers, enterprise, docs + older dumps (about, ai, build, changelog,
contact, download, now, security, switch).

## Stack
- Next.js on `static.linear.app/web/_next/` — hashed css modules per page
  (Tpxbzi3N.css style names)
- Media: `webassets.linear.app/images/`
- 1225/1227 assets fetched; only benign fails (2 prod-dead css hashes)

## Verification
- Desktop heights ~exact vs dumps (pricing/customers/method/careers/
  enterprise/docs all exact; index 9730 vs 9990)
- scrollWidth exact @1440/@390 on all checked pages, zero broken images
- Remaining 404s benign: `/api/draft-mode/status`, `?_rsc=` prefetches,
  `/api/user`, `/api/search-index`

## Mined cards
- `linear-type-system` — Inter Variable fractional 510/590
- `linear-palette` — #f7f8f8 canvas + chroma-free chrome
