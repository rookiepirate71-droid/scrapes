# patreon.com — teardown notes

Rebuild: `patreon-rebuild/` on :8504. 5 pages: index, pricing, about, apps, blog.
(`/create`, `/patron`, `/news`, `/pro` are app shells; blog.patreon.com redirects to www/blog.)

## Stack
- Next.js marketing app: `/_marketing_assets/_next/` on www.patreon.com
- Images: `c14.patreon.com` CDN paths; favicons `c5.patreon.com/external/`
- **styled-components v5** (`sc-*` classes) + Strapi CMS content (`strapi-link` classes, `data-hydra` GradientBackground JSON per section)
- Fonts: ABC Oracle Plus Variable (single family), Noto Sans CJK vars
- Scripts kept verbatim — pages hydrate fine once css complete

## Bugs fixed
- **Mega-nav rendered 10× too tall** (h=77634 vs 7430): styled-components nav collapse rules (`.section-wrapper{height:0;overflow:hidden}`) are injected by JS at runtime — NOT in SSR `<style data-styled>` dump. Fixed with per-page `runtime-*.css` dumps (`_dump-css-live.js`, 62–83KB each) linked last → heights match dumps exactly
- `_nuxt/` payload.js 404s are prod-dead (stale build hash 1774969832) — benign
- serve.js got `/_marketing_assets/` route → assets/www.patreon.com/_marketing_assets/ (kept-script chunk requests)

## Verification
- 5 pages × {1440,390}: heights match dumps (about/apps exact, others within ~1%); sw exact everywhere

## Design mined
- `patreon-type-system`: Oracle VF single family, 187.5px/250 display — largest+lightest in library
- `patreon-palette`: black canvas + per-section generative gradients + #5fc1f1/#f15ff1
