# monday.com teardown — COMPONENTS.md

Rebuild: `monday-rebuild/` on http://localhost:8495 — 7 pages, production lift.

## Pages
index, pricing, customers, careers, blog, crm, enterprise.

## Stack — Webflow + custom microfrontends
- Marketing pages are **Webflow**: `cdn.prod.website-files.com` (2,514 refs) +
  `websitepages.shared.*.min.css` chunks.
- Product embeds on `cdn.monday.com/build*/` css + `microfrontends.monday.com`.
- Media on Cloudinary (`dapulse-res.cloudinary.com`, `res.cloudinary.com`) —
  transform URLs contain commas, some fetches mangle (ERR fails, cosmetic).
- `/about`, `/platform`, `/company` are all monday's light 404 shell — dropped.
- Heavy ad pixels (hsforms, growsumo, doubleclick, linkedin) — stripped.

## Gotchas solved
- **Splide carousels without JS**: `.splide__slide--clone` elements sit at
  transform-baked positions extending to x=3093 → 1440px mobile overflow.
  Fix: `.splide,.splide__track{overflow:hidden}` + `.splide__list{transform:none}`.
- **GSAP pin-spacer** on crm: `.hp-agents-context_wrapper` baked
  `width:1440px;max-height:900px` + `.pin-spacer` `width:1440px;height:2250px`.
  ≤900px media query forces fluid width/auto height → sw 390 exact.
- careers sw=1465@1440 / 678@390 — **prod-identical** (verified live).
- customers h=16284 — **exact match to live**.

## Type — Poppins does everything
- h1 56–88px/**400** (weight DROPS as size grows — inverse of Spotify),
  h2 80px/400, pricing h1 44px/700, body 14–16px Poppins, weights 300/400/700.
- `Poppins, Roboto` fallback on pricing (different Webflow project css).

## Palette
- Signature indigo `#6161ff` (762 uses) + deep violet `#452aea`.
- Neutrals: ink `#181b34`/`#323338`, secondary `#676879`, hairlines
  `#c3c6d4`/`#dcdfec`, lavender washes `#f0f3ff`/`#eceff8`.
- Accents `#00d2d2` teal, `#00ca72` green — and a **massive categorical status
  palette** (~80 pinks/purples/oranges/reds) powering monday's column colors.

## Verified
7 pages × {1440,390}: sw exact or prod-identical, heights match dumps/live,
zero unexpected 404s (only cloudinary-transform video fails + placeholder.svg).
