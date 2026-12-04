# notion.com teardown — localhost:8510

Production DOM lift, scripts kept. 7 pages: index, pricing, enterprise,
customers, careers + older dumps (startups, templates).

## Stack
- Next.js on www.notion.com: hashed css chunks `/_next/static/chunks/*.css`
- `/front-static/` assets (fonts NotionInter + DieGrotesk-Var, page imagery)
- `/_next/image?url=` optimizer — needed decode-to-target in lift rw()
  (incl. root-relative inner urls resolved vs pageHost)

## Fixes
- serve.js `/_next/` + `/front-static/` fallback routes — hydration re-renders
  img srcs from RSC payload with ROOT-RELATIVE urls that bypass rewritten attrs
- front-static backfill: decoded `url=` params from DOM → 64 files fetched
- Result: sw exact @1440/@390 all pages; heights within ~1% of dumps
  (index 4776 vs 4820, pricing 7537 vs 7581); broken images 19→2 (bing pixels)
- Remaining 404s benign: vercel speed-insights, transcend.css, front-api
  notifications, metadata/cr-relay pixels

## Mined cards
- `notion-type-system` — Die Grotesk 500 flat + NotionInter
- `notion-palette` — warm paper + alpha-black + oklch warm grays
