# klaviyo.com teardown — COMPONENTS.md

Rebuild: `klaviyo-rebuild/` on http://localhost:8497 — 8 pages, production lift.

## Pages
index, pricing, email-marketing, customers, about, careers, blog, partners.
(`/products` redirects to index — substituted `/products/email-marketing`.)

## Stack — Astro on Cloudflare + Sanity CMS
- **Astro** via Cloudflare Pages: `/_cf-astro/*.css` route-split bundles +
  per-section `_astro/` dirs (blog/careers/customers each own layout css).
- Sanity CMS images on `cdn.sanity.io` (1,964 refs) + `static.klaviyo.com`.
- DOM carries Astro serialized props (`&quot;`-escaped JSON) — fetch regex
  grabs fake URLs inside them; harmless fails.
- Bing bat.js pixels counted as "broken images" — benign trackers.

## Verified
8 pages × {1440,390}: sw exact everywhere, heights match dumps
(careers -9px, blog -273px lazy variance), zero 404s.

## Type — Klaviyo Degular + Instrument Sans
- **Klaviyo Degular** display: h1 64px/**400** lh 67.84px (~1.06),
  h2 40px/400 lh=40px (1.0 crop on subheads).
- **Instrument Sans** body/UI: 16px, h2 32px/600.
- Degular = same type foundry family as Zapier's Degular Display — the
  "friendly geometric sans" cluster now has two entries (zapier 164px/500,
  klaviyo 64px/400 — weight drops with scale again).

## Palette — playful commerce brights on warm paper
- ink `#1d1e20` (782 uses — near-black, slight warmth) + `#232426`/`#101828`
- brand coral-red `#ff4b33`/`#ff4b32` + deep `#e0270e`
- electric blue `#3a3aff`, acid yellow `#deff00`, pinks `#eb6fb7`/`#faadff`,
  plum `#744a6e`
- paper `#fffcf9` (warm off-white) / `#f3f2f1` washes / `#e2e5e8` lines
- Many accents but each section picks ONE — chrome stays ink+coral.
