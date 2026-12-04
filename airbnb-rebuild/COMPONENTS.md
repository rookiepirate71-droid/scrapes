# airbnb.com teardown — COMPONENTS.md

Rebuild: `airbnb-rebuild/` on http://localhost:8493 — 5 pages, production lift.

## Pages
index (search-app shell, h=900 app viewport — faithful), about, careers, help, host.

## Stack — four hosts, three frameworks
- `www.airbnb.com` marketing/help/host: Rails + Hyperloop/metroRequire bundles on
  `a0.muscache.com/airbnb/static/packages/` (spa css per package entrypoint).
- `/about` **302s to news.airbnb.com/about-us** — a Next.js app
  (`/_next/static/chunks/` + `/_next/static/media/` variable fonts). Needed
  `news.airbnb.com` in hosts + per-page pageHost.
- `/careers` is **careers.airbnb.com WordPress**: `wp-content/themes/airbnb-careers/dist/app.css`
  + Jetpack `/_static/??-<base64>` combined-css endpoint (query IS the filename —
  sanitized to `_static/<payload>.css`, same trick as wandb `_static/??`).
- Media: `news-assets.withairbnb.com`, `images.contentstack.io`,
  `a0.muscache.com` (483 refs — css/js/images all on the CDN).
- Heavy ad pixels (GTMs, Osano cmp, adsrvr, cloudfront tag.js) — stripped at lift.

## Gotchas solved
- Prod `/pricing`, `/trust-and-safety`, `/newsroom` are **real 404s**; `/magazine`,
  `/experiences` dump the same SPA shell as index — dropped all.
- `/_next/*` chunks 404 on www.airbnb.com — they belong to news.airbnb.com;
  fetch baseHost now maps per-dom-file (careers→careers, about→news, else www).
- css `url()` rewrite resolves root-relative refs against the css file's OWN
  host dir (`assets/<host>/...` → pageHost=seg[0]).

## Type
- **Airbnb Cereal VF** (variable) everywhere: h1 120px/700 lh 64px (host hero —
  size>leading, deliberate crop), careers h1 72px/500, h2 48px/500, body 14–18px.
- News site adds **Rausch** serif + **Airbnb Cereal** + system stack; Google Sans
  for UI labels.
- Weight range exploited: 400 body / 500 headlines / 600-700 display — VF does
  the hierarchy, not size jumps.

## Palette (measured)
- paper `rgb(255,255,255)` · ink `rgb(34,34,34)` (#222) · secondary `#484848`,
  `#717171`, `#b0b0b0`, hairline `#ddd`.
- Brand coral `#ff385c` (Rausch-adjacent) — CTA/active only, never large fills.
- No dark sections on marketing pages; photography carries color.

## Verified
5 pages × {1440,390}: sw exact (1425 fixed-width app shell on index/host —
prod-identical), heights match dumps exactly, zero broken imgs, zero 404s,
zero hidden-text elements.
