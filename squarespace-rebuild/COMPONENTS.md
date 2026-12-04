# Squarespace.com — teardown notes

Lift of squarespace.com marketing site. 8 pages: index, pricing, templates, customers, about, careers, blog, webinars.

## Stack
- Custom SSR (not Next/Gatsby/Astro) — heavy Emotion CSS-in-JS: hashed `css-*`/`AppLayout-module__*` classes
- Critical styles inline as `<style data-emotion>` in `<head>`; **additional runtime emotion rules only exist in JS-injected stylesheets** — dumped per-page via `runtime-*.css` (`_dump-css-live.js`) and linked last. templates page needed `runtime-templates.css` for `grid-column: span 10` etc. Without it the template grid collapsed (h 2637 vs live 5192).
- Assets on `assets.squarespace.com`, `media-www.sqspcdn.com`, `images.squarespace-cdn.com`, `static1.squarespace.com`, `definitions.sqspcdn.com`, `webinars.squarespace.com`
- `assets.squarespace.com/universal/*` **403s all datacenter fetches** (UA/referer-gated) — css degrades gracefully, pages still render
- Protocol-relative `//assets.squarespace.com/...` refs mangled into double-path jobs in fetch — benign fails
- `media-www.sqspcdn.com` card-carousel `payment-2-*-w.jpg` = prod-dead 404s

## Pages & verification (@1440 / @390)
| page | sw | h | notes |
|---|---|---|---|
| index | 1440 / 390 | 7732 | dark hero, exact-ish (-112 vs dump) |
| pricing | 1440 / 390 | exact | |
| templates | 1440 / 390 | 5192 / 3935 | desktop exact after runtime css; mobile is desktop-DOM approximation; sticky filter bar needed ≤900px margin reset (sw 414→390) |
| customers, about, careers, blog, webinars | exact | exact | |

## Design system (mined)
- **Type**: custom **Clarkson** VF, all display at weight 300–400. h1 64px/300 lh 66.56 (index), pricing h1 56px/300, templates h1 56px/400 lh 56; h2 40px/400; body 16px/400. Hierarchy from size + tracking, never weight.
- **Color**: pure monochrome chrome — `#fff` paper, `#000` heroes, `#1a1a1a`/`#2f2f2f` dark card surfaces, `#888` secondary text, `#ddd` hairlines. Zero chromatic accent in UI; all color is template/product imagery.
- Cards: `squarespace-type-system`, `squarespace-palette`
