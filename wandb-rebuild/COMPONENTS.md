# wandb.ai teardown — COMPONENTS.md

Rebuild: `wandb-rebuild/` on http://localhost:8490 — 6 pages, production lift.

## Pages
index, pricing, blog, customers, security, careers.
(`/about-us` is a prod 404; `/solutions` is an unhydrated shell — dropped.)

## Stack — three-layer hybrid
- **wandb.ai** = CoreWeave "Forge" Vite/MFE shell (`/shell-assets/`, module-federation
  remotes on `id.coreweave.com` + `forge.coreweave.com`). index/security dumps were
  SPA shells → re-captured with `_dump-live.js` post-hydration.
- **site.wandb.ai** = the actual WordPress/Elementor marketing site serving all
  content css/js/uploads (`/wp-content/`, `/_static/`, google-fonts css dir).
- `/fonts/source-sans-3/` on www.wandb.ai.

## Gotchas solved
- `_static/??<base64>` combined-css: the `??blob` is a QUERY string on path
  `/_static/` — 12 bundles fetched via `_fetch-static-css.js`, stored as
  `_static/<sanitized>.css`, hrefs patched post-lift.
- css `url('/wp-content/...')` inside site.wandb.ai css must resolve to
  site.wandb.ai not www.wandb.ai — lift's css walk hardcoded www host; patched
  8 refs + fetched the one live svg.
- security page scrollWidth 1566 = prod-identical (hidden Marketo form at
  left:-1000) — faithful, not a bug.

## Type
- Display: **Source Serif 4** — h1 72px/600 lh72, h2 38–40px/400 — serif on dark.
- Body: Source Sans 3 (1572 uses) + legacy Source Sans Pro; mono Consolas /
  Source Code Pro; icomoon icon font.

## Palette (measured, dark-first)
- body bg `rgb(26,28,31)` warm near-black · sections `rgb(33,36,41)`/`rgb(32,34,38)`
- text white + `rgb(173,176,181)` gray · accent teal `rgb(0,175,194)` ·
  alert red `rgb(220,38,38)`.

## Verify
6 pages × {1440,390}: scrollWidth exact (security = prod), zero 404s, zero
broken images (one Bing pixel on pricing). Cards: wandb-type-system, wandb-palette.
