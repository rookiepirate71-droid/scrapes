# Vercel.com teardown

Source: `firecrawl-vercel/dom/*.dom.html` (17 pages) + `assets/` (3 CSS chunks ~1.1MB, Geist fonts, ~670 immutable media files).
Rebuild: `vercel-rebuild/` on http://localhost:8427 — **100% production lift** (real DOM + real CSS + proxied `_next/image`).

## Stack

- Next.js App Router, basePath `/vc-ap-vercel-marketing` (marketing app); `/templates` is a second app (`vc-ap-vercel-templates`).
- Styling: **Tailwind v4 utilities** + `--ds-*` design-token layer (Geist Design System). No runtime CSS-in-JS problem — all styles are in 3 static chunks, so no runtime.css dump needed (unlike Linear).
- Theme: `light-theme` / `dark-theme` / `invert-theme` classes on `<html>` (next-themes).
- Type: **Geist Sans** (variable) + **Geist Mono** + **GeistPixel_*** (Circle/Grid/Line/Square/Triangle) — vendored woff2 in `assets/_next/static/immutable/media/`.

## Token system (`--ds-*`)

Every color ships 4 ways: `--ds-<name>-<step>` hex, `lab()`, `oklch()`, and `--ds-<name>-<step>-value` as `h, s%, l%` triplet for `hsla(var(...), 1)` alpha compositing. Steps run 100→1000 (100 = lightest surface tint … 1000 = darkest ink in light mode; inverted in dark). Grays are pure neutral (`0,0%,X%`). Accent ramps: blue, amber, red, green, teal, purple, pink, gray.

Backgrounds: `--ds-background-100` = `#fff`/`#0a0a0a`-ish (light/dark), `--ds-background-200` = `#fafafa`/`#000`. `:root` sets `background-color: var(--ds-background-200)`.

## Type scale (`text-heading-*` utilities)

Geist Sans, `font-weight:600` (24/40/48 also accept 450). Tracking ≈ **-0.06em**:

| class | px | lh | tracking |
|---|---|---|---|
| text-heading-14 | 14 | 20 | -0.28px |
| 16 | 16 | 24 | -0.32 |
| 20 | 20 | 26 | -0.4 |
| 24 | 24 | 32 | -0.96 |
| 32 | 32 | 40 | -1.28 |
| 40 | 40 | 48 | -2.4 |
| 48 | 48 | 56 | -2.88 |
| 56 | 56 | 56 | -3.36 |
| 64 | 64 | 64 | -3.84 |
| 72 | 72 | 72 | -4.32 |

Hero pattern: `text-heading-40 @md:text-heading-64 text-balance text-gray-1000`.

## Page anatomy (marketing app)

- **Product hero** (ai-sdk, agent, sandbox, ci, fluid, security…): `section.py-16 @md:py-24 @lg:py-36` → `grid grid-cols-12 gap-x-6 gap-y-12` → copy col `@lg:col-start-1 @lg:col-end-7` (h1 + `flex gap-4 flex-wrap` CTA links, `role=link` styled as buttons) + media col. `@container` queries throughout.
- **Pricing**: h1 "Scale your app, control your costs" + `rounded-xs border border-gray-alpha-400` table with `divide-y divide-gray-alpha-400`, `grid-cols-1 @lg:grid-cols-*` tier columns.
- **Customers**: `max-w-[1448px] px-6`, h1 `text-[48px] @md:text-[72px] tracking-tighter`, horizontal **snap-scroll rail** (`snap-x snap-mandatory`, cards `w-[90%] @lg:w-[70%] aspect-video`), logo grid below.
- **Footer/header**: shared across pages, lifted verbatim.

## Rebuild notes

- `serve.js` maps any path containing `/_next/static/` → `assets/_next/static/` (handles all 3 basePaths), proxies `/_next/image` + both app image prefixes → vercel.com.
- `_fetch-missing.js` re-scans all DOMs for `/_next/static/*` refs and backfills missing immutable assets.
- Mobile fixes: `enterprise` + `agent` needed `overflow-x:clip` on html/body (decorative 1089px SVG / 1232px demo canvas are JS-sized; prod clips via JS we don't run).
- `domains` page is an interactive agent-domain search — DOM lifts fine but its demo is JS-driven (approximation).
- Verified: 17 pages × {1440, 390, 768}px — scrollWidth exact, zero page errors, zero broken images, zero unexpected 404s.

## Cards mined

See `site-components/cards/`: `geist-design-tokens`, `geist-heading-scale`, `vc-product-hero`, `vc-snap-card-rail`, `vc-pricing-table`, `vc-theme-classes`.
