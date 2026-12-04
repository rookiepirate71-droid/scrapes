# stripe.com teardown — localhost:8507

Production DOM lift, scripts kept. 14 pages: index, pricing, payments, customers,
about, blog, careers, docs + product pages (billing, connect, issuing, radar, tax,
treasury — from earlier dom dumps in firecrawl-stripe/dom/).

## Stack
- Next.js SSR statics on `b.stripecdn.com/mkt-ssr-statics/assets/_next/`
- Images: `images.stripeassets.com` (3119 refs), `assets.stripeassets.com`
- Fonts: **Sohne** variable + **SourceCodePro** on b.stripecdn.com
- Design system: `--hds-*` tokens (font-family/weight/family-code)
- docs.html = docs app shell; kept scripts redirect to prod (excluded from verify)

## Verification — cleanest lift yet
- 1712/1712 assets fetched, zero fails; phase2 css url() 9/9
- 13 pages × {1440,390}: scrollWidth EXACT everywhere, heights within ~1% of dumps
  (pricing 12343 exact, about 2122 exact, blog 11270 exact, payments 19517 vs 19461)
- Zero broken images; only benign 404s: `/source-attribution/imt.js` tracker +
  `/in/notifications?as=json` endpoint

## Mined cards
- `stripe-type-system` — sohne-var, weight 300 for ALL display
- `stripe-palette` — #533AFD blurple + navy ink ramp
