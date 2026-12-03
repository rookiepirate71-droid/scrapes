# Resend.com teardown

Source: `firecrawl-resend/dom/*.dom.html` (10 pages) + `assets/` (`/_next/static/immutable/*`, `/fonts/*`, `/static/*`, `/docs/_mintlify/*`).
Rebuild: `resend-rebuild/` on http://localhost:8431 — **production lift**.

## Stack

- Next.js App Router, no basePath — assets at `/_next/static/immutable/` (chunks/css/media)
- **Tailwind v4** utility classes + `--font-*`/`--radius-*` token layer (same family as Vercel but distinct token names)
- Content images: `cdn.resend.com` (absolute) + `/_next/image?url=` optimizer (proxied by serve.js)
- `/docs` is a **Mintlify** sub-app (`/docs/_mintlify/assets/*` — separate css/js/fonts)
- Fonts (8 woff2): **domaine** (display, Regular/Medium/Bold), **abc favorit** (display), **inter** (UI), **commit mono** (+italic), PaperMono — under `/_next/static/immutable/media/` + `/fonts/website/`

## Design system

- **6+ font roles**: `--font-domaine` (hero display), `--font-abc-favorit`/`--font-display`, `--font-inter`/`--font-sans`, `--font-commit-mono`/`--font-mono`, `--font-univers`, `--font-serif`, `--font-lateral`
- Hero type: `font-domaine text-[4rem] md:text-[6rem] tracking-[-0.01em] leading-[100%]` → **64→96px**, computed h1 76.8px/400
- `effect-font-gradient`: `-webkit-text-fill-color:transparent` + `linear-gradient(to bottom right,#fff 30%,#ffffff80)` — white fade on dark heroes
- `effect-font-styling`: OpenType features `"ss01","ss04","ss05","ss11"` on domaine
- Palette: ink ramp `#121212/#191919/#2a2a2a/#323232`, paper `#fefefe`, **signature mint `#62FFB3`**, accents `#f6339a` pink `#e12afb`/`#8d54ff` purple `#00c758`/`#22c55e` green `#f99c00` amber `#6a7282` grey
- Radius: Tailwind scale `--radius-md .375rem / lg .5 / xl .75 / 2xl 1 / 3xl 1.5` + pill `2147483647px`

## Verified

10 pages × {1440, 390}px: scrollWidth exact, zero broken images, zero JS errors. Dead prod refs excluded (`/fonts/inter/*`, some `/static/*` 404 on resend.com itself — removed bogus downloads). docs page is Mintlify JS-app — DOM lifted, interactive bits approximate.

## Cards mined

`resend-type-system` (multi-font + gradient text + OT features), `resend-palette` (mint accent + ink ramp).
