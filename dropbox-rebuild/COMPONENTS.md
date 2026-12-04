# dropbox.com — teardown notes

Rebuild: `dropbox-rebuild/` on :8502. 9 pages: index, plans, features, business, about, solutions, templates, news, blog-index.

## Stack
- "metaserver" design system: `cfl.dropboxstatic.com/static/metaserver/` (css + dig-fonts: Atlas Grotesk, Sharp Grotesk, paper fonts)
- `fjord.dropboxstatic.com/warp/` — icon/component CDN
- `aem.dropbox.com/cms/` — AEM assets incl .mov/.webm product videos; blog is AEM at blog.dropbox.com
- Scripts kept verbatim — hydration works

## Bugs fixed
- serve.js sed broke `.listen(8502,()=>` → `,()=>` — fixed
- AEM `x.png/_jcr_content/renditions/x.webp` URLs collide with base `x.png` file on disk → rewritten to `x.png.d/_jcr_content/` in HTML + 69 rendition files fetched (23 bases)
- `www.dropbox.com/cms/...` URLs prod-404 but aem serves them → fetch falls back to aem host, stores under www path
- Verify needs ~6s+ settle (heavier JS); index looked collapsed at 2.8s but is fine at 6s (h=9521 vs dump 9548)
- Thai font subset 404s are prod-dead; marketo/bizible protocol-relative mangles benign

## Verification
- 9 pages × {1440,390}: heights match dumps (blog-index 6886 exact, news 4348 exact, others within ~1%); sw exact except plans@390=391 (1px); zero localhost 404s after rendition fix

## Design mined
- `dropbox-type-system`: Atlas Grotesk Web + Sharp Grotesk, flat 500, modest scale
- `dropbox-palette`: #f7f5f2 greige + #1e1919 warm ink + #0061fe + #dff29f
