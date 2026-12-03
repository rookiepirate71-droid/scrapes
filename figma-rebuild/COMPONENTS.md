# Figma.com teardown

Source: `firecrawl-figma/dom/*.dom.html` (10 pages) + `assets/` (`/_netlify/_next/static/*` — css/js/media/wasm).
Rebuild: `figma-rebuild/` on http://localhost:8430 — **production lift**.

## Stack

- Next.js on **Netlify** — all framework assets under `/_netlify/_next/static/` (relative, same-origin)
- **Emotion CSS-in-JS** — but unlike Linear, ALL styles are SSR'd into `<style data-emotion>` blocks inside `<head>` (143–205KB per page). The lift works by **carrying the entire original `<head>`** — this is the key difference from the Linear runtime.css approach: no live dump needed
- Type: **figmaSans** variable woff2 with axes `wdth` (96–98), `wght` (330–700), `MONO` — set via `font-variation-settings`, not just font-weight
- Content images: `cdn.sanity.io/images/599r6htc/regionalized/*` (Sanity CDN, left absolute); vimeo iframes
- `media/rive.ac4ff0e0.wasm` — Rive runtime for animations (fetched, unused without JS)

## Design system (from `_head.css`, 161KB of emotion css)

- **Lego block layout** — figma literally names sections "lego blocks": `--f-lego-block-padding` 5/7.5/10rem, `--f-columns` 1/12/24/48, `--f-gutter` 24px→col-width, `--f-max-content-width` 1440/1680px
- Secondary grid: `--fig-grid-columns:12`, `--fig-grid-gutter:1rem`, `--fig-grid-margin:1.5rem`
- Type ramp (rem): **5.375rem (86px) / 4.5rem (72px) / 4rem (64px) / 2.75rem (44px)** display — all `font-weight:400` + `wdth:96` + tight negative tracking (-0.1075rem @86px); body 1–1.25rem at `wght:330–480`
- Palette in head css is mostly `#000`/`#FFF` (dark hero sections); brand accents (#4D49FC indigo, #E4FF97 lime, #FFB3B3) sparse — figma leans on product-color sections
- `flavor`/`accent`-like variety comes from per-section background colors, not theme classes

## Verified

10 pages × {1440, 390}px: scrollWidth exact, zero JS errors, zero broken images (except 3 plugin icons that 404 on production too — `figma.com/community/resource/*/icon` requires auth). Heights match live (~8.8k index). Remaining benign 404s: `/api/user`, `/login_iframe` (auth), `/assets/*` on developers (dead on prod too — legacy snapshot).

## Caveats

- `developers.html` is a legacy snapshot — its own `/assets/css` 404s on production; page renders unstyled like the real edge case
- Scroll-driven section mounting + Rive animations need JS — static lift shows final-state DOM only
- `community`/`plugins` pages are a different app (community.figmas) with smaller type — lifted fine

## Cards mined

`figma-type-system`, `figma-lego-grid`, `figma-head-carry-lift` (technique → site-rebuild-debugging).
