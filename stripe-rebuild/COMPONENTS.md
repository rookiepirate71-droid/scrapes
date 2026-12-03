# Stripe.com teardown

Source: `firecrawl-stripe/dom/*.dom.html` (10 pages) + `assets/` (mkt-ssr-statics Next.js statics) + `assets-srv/` (mkt-statics-srv per-component css) + `runtime/*.css` (JS-injected styles).
Rebuild: `stripe-rebuild/` on http://localhost:8429 — **production lift**.

## Stack

- Next.js SSR (`__next` root), two CDNs: `b.stripecdn.com/mkt-ssr-statics/assets/` (framework css/js/fonts) and `b.stripecdn.com/mkt-statics-srv/assets/` (~300 per-component `v1-*.css` files, many **lazy-loaded by JS after hydration**)
- Content images: `images.stripeassets.com` (public CDN, left absolute)
- Type: **Sohne** (custom, woff2) + SourceCodePro; `html[lang^=ja]` weight overrides for Japanese
- Theme: `body.theme--Light/Dark` + `flavor--Twilight` + `accent--Purple` classes; all CSS scoped under `html.MktRoot`

## Component system

BEM-ish: `Copy` block with `variant--Hero/Section/Subsection/Stat/Footer/Detail`, `Copy__title`/`Copy__body`. Variant styling via CSS custom properties:

```css
.CopyTitle--variantHero{--titleFontSize:48px;--titleLineHeight:56px;--titleLetterSpacing:-0.02em}
@media (min-width:1112px){.CopyTitle--variantHero{--titleFontSize:56px;--titleLineHeight:68px}}
.CopyTitle{font-size:var(--titleFontSize);line-height:var(--titleLineHeight);font-weight:var(--titleWeight);letter-spacing:var(--titleLetterSpacing)}
```

Type ramp: Hero 48→56/68 · Section 34→38 · Subsection 24→26 · Stat/Footer 24 · Detail 15/1.6 semibold. Weight via `--fontWeightBold`/`--fontWeightSemibold` vars (Sohne variable).

## Lift recipe (what made it faithful)

1. Fetch `mkt-ssr-statics` AND `mkt-statics-srv` assets separately (two prefixes!)
2. **`_live-sheets.js`** — load each page live, scroll full height, collect `document.styleSheets[].href` → catches JS-lazy css absent from SSR `<link>` tags (payments had 101 sheets live vs 5 in SSR HTML)
3. **`_live-css.js`** — dump `<style>` contents + `cssRules` of href-less sheets + `adoptedStyleSheets` → `runtime/<page>.css` (0–316KB; the `Copy__title`/`variant--Hero` classes live ONLY here)
4. Preserve the original `<html>` tag verbatim — `class="MktRoot"` scopes all CSS; dropping it killed every style
5. Strip `<script>` except `application/ld+json`

## Verified

10 pages × {1440, 390}px: scrollWidth exact, zero page errors, zero broken images, zero 404s. Heights match live within ~0.5% (payments 19,349 vs 19,461; connect 14,180 vs 14,140; billing exact 10,737).

## Cards mined

`stripe-copy-variants`, `stripe-theme-classes`, `stripe-lift-recipe` (technique → also in site-rebuild-debugging).
