# figma.com teardown — localhost:8508

Production DOM lift, scripts STRIPPED (exception — hydration crashes to
error boundary h=844 once chunks load; SSR DOM + runtime css renders exact).
13 pages: index, pricing, customers, blog, careers, enterprise + product pages
(design, figjam, prototyping, slides, developers, plugins, community).

## Stack
- Next.js on **Netlify**: `/_netlify/_next/` chunks+css+media
- `fig-*` hashed classes = Figma's own compiled css — only reachable via
  runtime stylesheet dump (link css is a 1KB loader)
- Media: `static.figma.com`, s3-figma-hubfile/vids CDNs
- Old webpack pages (plugins/community/developers) use `webpack-artifacts/*.min.css.br`
  brotli files — partially dead on prod (styles.ed8c4039.css 404s even on prod)

## Fixes
- serve.js `/_netlify/` fallback route (raw + rawEnc for %5Blang%5D paths)
- `_dump-css-live.js` per page → `runtime-*.css` (150–207KB each, 11 pages)
- Result: desktop heights **EXACT vs dumps** on 5/6 primary pages
  (index 8812, pricing 9289, customers 8695, careers 14818, enterprise 7654);
  blog +100px. sw=1440/390 exact everywhere.
- plugins/community runtime css = 0KB (prod serves .br webpack css) — pages
  still render reasonable heights via their own link css.

## Mined cards
- `figma-type-system` — figmaSans, weight flat 400
- `figma-palette` — pure monochrome + oklch alpha ramp
