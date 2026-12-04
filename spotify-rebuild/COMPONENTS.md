# spotify.com teardown — COMPONENTS.md

Rebuild: `spotify-rebuild/` on http://localhost:8494 — 5 pages, production lift.

## Pages
index (web-player app shell, h=900 viewport — faithful), premium, download,
about, newsroom (newsroom.spotify.com WordPress).

## Stack
- `www.spotify.com` marketing: Next.js-style chunks on `wwwmarketing.scdn.co`
  + Encore design-system classes (`encore-*`, `e-10750-*`) + Spotify Mix fonts.
- index is the **logged-out web player shell** — `open.spotifycdn.com/cdn/build/
  web-player/` css chunks, min-width 800px app layout (prod-identical overflow).
- newsroom.spotify.com: WordPress + `ftr` theme, Contact Form 7.
- Media on `storage.googleapis.com`, `i.scdn.co`, `www-growth.scdn.co`,
  `pickasso.spotifycdn.com` — all scdn/google CDN absolutes.
- Heavy trackers (GTM, cookielaw OneTrust) — stripped.

## Gotchas solved
- `/careers` is Spotify's own **404 page** ("This page is out of tune") — dropped.
  `/charts`, `open.spotify.com` dump the same app shell as index — dropped.
- **GSAP ScrollTrigger pin-spacer artifact**: premium.html carries inline
  `width:1120px` on `.pin-spacer`/FeatureCard blocks baked at desktop viewport.
  Without JS they never reflow → 1136px mobile overflow. Fixed with a
  `max-width:900px` media query forcing `width:100%!important` on
  pin-spacer/FeatureCard/ScrollingHero/ScrollingImageGallery → sw 390 exact.
- index sw=1452@1440 and 812@390 — **prod-identical** (app shell min-width 800).

## Type — three font eras coexist
- Marketing: **SpotifyMixUITitleVariable** — premium h1 **128px/900**,
  h2 48px/400; about h1 48px/700 SpotifyMixUI.
- Newsroom: **"Spotify Mix"** 48px/700 + **"Spotify Mix-Narrow"** 44px/**800**.
- Product shell: **CircularSp** (Spotify's product face) + Encore system.
- Variable weight does hierarchy: 400→900 on one family.

## Palette
- `#1ed760` signature green (367 css uses — NEW brand green, brighter than
  legacy #1DB954) · app dark `#121212` · ink `#000`/`#282828` · gray ramp
  `#b3b3b3`/`#535353` · paper `#fff`/`#f9f9f9`.
- Green reserved for play buttons/CTAs; marketing pages alternate dark hero
  sections with white content.

## Verified
5 pages × {1440,390}: heights match dumps (newsroom 5957 exact), sw exact
or prod-identical, zero broken imgs, zero 404s.
