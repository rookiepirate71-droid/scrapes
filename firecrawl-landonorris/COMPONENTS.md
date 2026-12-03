# landonorris.com — frontend teardown

Source: `C:\Users\pvish\Downloads\firecrawl-landonorris\`
- `pages/` — raw HTML ×7 (Webflow SSG)
- `dom/` — rendered DOM ×7 (post-JS, via playwright-service)
- `firecrawl/` — markdown+html per page
- `assets/` — 398 files mirrored from cdn.prod.website-files.com + itsoffbrand.io

## Stack
Webflow + custom agency JS (`lando-by-OFF+BRAND`, `offbrand-app`, Rive
animations, WebGL `gl-canvas` hero helmet, Klaviyo, iubenda). jQuery 3.5.1.
Fonts: **Brier** (single woff2, weight 700 — display serif/sans hybrid) and
**Mona Sans Variable** (wght 200-900? + wdth axis — the same family Hermes uses).

## Palette (CSS vars, verbatim)
- `--color--dark-green: #282c20` — page background (dark olive)
- `--color--black: #111112`
- `--color--white: #f4f4ed` — primary text (warm off-white)
- `--color--lime: #d2ff00` — THE accent (buttons, highlights, footer glow)
- `--color--lime-off: #b2c73a`, `--color--lime-zero: #d2ff0000`
- `--color--green-off-white-1: #dde1d2`, `-2: #b4b8a5`
- `--color--grey-1: #ebeee0`, `--color--grey-2: #c8cbbd`, `--color--grey-on-track: #b9bbad`
- `--color--cream: #efefe5`, `--color--orange: #ff6b00`
- dark-green tints: `#3b3c38`, `#535450`

## Type scale (CSS vars)
- `--text--impact: 7.9375rem` — giant impact lines
- h1 4rem / h2 4.5rem / h3 2rem / h4 1.5rem / h5 1.2rem / h6 1rem
- `--text--reg: 1.6rem`, `--text--med: 2.76rem`
- eyebrow `.625rem` uppercase, wght 700, wdth 100, lh 1
- `.text-title-lg-brier`: Brier 700, 4.6875rem, lh .886
- `.text-title-lg-mona`: Mona Sans wght 750 wdth 93, 4.5rem, uppercase, ls -.125rem, lh .886
- `.text-impact-lg-mona`: 7.9375rem, wght 660 wdth 93, uppercase, ls -.0625rem, lh 90.6%

## Signature components
- **Buttons** `.btn-w`: lime bg, dark-green text, radius .54rem, h 3rem,
  mono-spaced caps ("S t o r e" letterspaced via spans)
- **Nav**: logo + spaced-letter links (Home/On Track/Off Track/Calendar),
  Store CTA, full-screen menu overlay w/ image track + social links,
  theme flips dark/light per section (`data-nav-theme-target`)
- **Hero** (`home-hero`): full-viewport, WebGL helmet canvas, "Next Race"
  eyebrow card (Yas Marina GP), giant "Lando Norris / 2025 McLaren Formula 1
  Driver" title, swipe/scroll hint, marquee "mclaren f1 since 2019"
- **Horizontal track**: pinned horizontal-scroll section of large photos
  w/ quote overlays ("It doesn't matter where you start…") + event eyebrows
- **OTOT split**: giant ON TRACK / OFF TRACK two-column nav to sub-pages
- **Hall of Fame helmets**: grid of 15 helmet cards, base+hover webp pair,
  lime mask extender pngs, hover clip-path ellipse reveal
- **Lando exe / collabs**: partner logo grid (Ralph Lauren, Google, PS4,
  TUMI, Hilton, Uber, KART, Bell, Pure Electric, Mind, Quadrant)
- **Store callout**: gold product webps + "World Drivers' Champion" + CTA
- **Socials callout**: dark variant w/ photo collage + TikTok/IG/YT/Twitch
- **Footer**: dark-green, lime radial-gradient glow rising from bottom
  (`radial-gradient(circle farthest-corner at 50% -190%, transparent 68%, lime 83%)`),
  partner logo strip, spaced-letter link columns, giant "Always bringing the
  fight." impact text, business-enquiries CTA, legal row

## Motion
- Only 1 CSS keyframe (`spin`) — nearly all motion is JS-driven (offbrand
  scroll engine: horizontal pin, sticky hero, Rive animations, char-split
  text reveals `.char`/`.high-line-reveal`, marquee via JS/GSAP)
- Signature easings/durations live in `--animation-default` var
- Rebuild approximates: CSS marquee, hover states, reveals via IO

## Rebuild notes
- Pages: / /on-track /off-track /calendar /partnerships /legal/* (7 total)
- Webflow div-soup → rebuild uses clean semantic structure, same tokens
- Rive/WebGL helmet → approximated with real helmet webp images
- All imagery is real, downloaded locally (289 webp + 84 svg)
