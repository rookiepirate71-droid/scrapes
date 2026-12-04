# vercel.com teardown — localhost:8511

Production DOM lift, scripts STRIPPED (hydration crashes once chunks load —
same error-boundary wipe as figma; SSR DOM renders faithful).
17 pages: index, pricing, customers, blog, enterprise, about, careers +
older dumps (agent, ai-gateway, ai-sdk, changelog, ci, fluid,
frameworks-nextjs, sandbox, security, templates). domains/products dropped
(CSR shells, empty bodies).

## Stack
- Next.js under `/vc-ap-vercel-marketing/_next/static/immutable/` on vercel.com
- `assets.vercel.com/image/upload/` Cloudinary-style img CDN + favicons
- blob.vercel-storage.com media
- Fonts: GeistSans VF + GeistMono + GeistPixel family

## Fixes
- serve.js `/_next/` fallback incl `/vc-ap-vercel-marketing/_next/` prefix +
  `/_next/image` decode (diagnosed before deciding to strip)
- _lift.js rw(): `/_next/image` decode incl root-relative inner urls
- scripts stripped post-lift → all pages render, sw exact @1440/@390,
  zero 404s on primary pages, heights within ~3% of dumps

## Mined cards
- `vercel-type-system` — GeistSans VF fractional 450
- `vercel-palette` — #171717 neutral + single-use #0072F5
