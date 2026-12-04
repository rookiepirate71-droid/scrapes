# Coinbase.com teardown

- **Source:** https://www.coinbase.com (scrapes: `firecrawl-coinbase/dom/`, 6 dumps)
- **Rebuild:** `coinbase-rebuild/` — http://localhost:8469 (serve.js)
- **Pages (6):** index, price, learn, about, careers, developer_platform
- **Stack:** Coinbase Design System (CDS) — sw-cache hashed assets (`/assets/sw-cache/a_*.css|js|woff2`), styled-components v6 + atomic utility classes (`l2-ff l2-fs l2-fw l2-lh`, `fg-*`, `inline-*`). 41 css + ~10 woff2 fetched; phase2 url() pass covered fonts.
- **Type:** 6 custom families, 4 CDS roles (display/sans/text/mono) + condensed + icons. Scale: d1 96px→d4 52px display @400, t1–t5 44→20px, headline 20/600, body 18/400 **CoinbaseText**, labels 600, caption uppercase. See `coinbase-type-system`.
- **Color:** `--color-*` semantic layer, brand blue `rgb(0,82,255)` (#0052FF), subtle/bold pairs per hue, dark theme ids (`cdxv2-dark/brand/secondary`). See `coinbase-palette`.
- **Verify:** 6 pages × {1440,390}px — scrollWidth exact, 0 broken images, 0 404s, 0 JS errors.

## Lift incidents (both fixed)

1. **Absolute same-host URLs survived the lift** — all `<link href="https://www.coinbase.com/assets/sw-cache/…">` stayed absolute, so css/fonts/images loaded from prod (or failed). Rewrote `https://www.coinbase.com/` → `/` across all pages; serve.js CDN fallback (`firecrawl-coinbase/assets`) resolves them. `_fetch-assets.js` should localize same-host absolute URLs at lift time.
2. **JS-injected theme + styled-components = unstyled rich text** — `--cds-font-*` vars and all `--fontFamily-*/--fontSize-*/--fontWeight-*` triplets are defined in a JS token chunk (`c_B27pmng9.js`), injected at runtime; styled-components v6 keeps rules in `sheet.cssRules` so the `<style data-styled>` tag serializes EMPTY. Result: headings fell back to Times New Roman. Fix: `_fix-cds.js` injects `:root` font vars + the full d1–l type-scale class block (extracted from the JS token table, incl. -d/-t/-m breakpoints), plus `cds-richtext-fix`/`cds-rt2` styles mapping `richTextElements__Styled*` classes to the right CDS family. `_dump-css-live.js` could NOT help — prod now serves a different variant (`_f9e…` hashed classes, 0 stylesheet links), so the dump DOM and live DOM diverge.

## Notes

- Prod DOM contains a locale/region dialog ("Language and region") — harmless, renders as prod.
- `runtime-*.css` dumps (43KB each) captured only the 2 inline sheets live exposes — kept for reference, not linked.
