# Contra Labs — Frontier Design Benchmark teardown

Source: https://contralabs.com/frontierdesign (+ /gallery, /jobs/<12 slugs>)
Rebuild: `C:\Users\pvish\scrapes\contra-rebuild` → http://localhost:8428
Assets: `firecrawl-contralabs/assets/` (all CSS/JS/media, ~430 files, served via `/fd/`)

## Stack
- Next.js (turbopack chunks) + hand-written CSS design system + progressive-enhancement JS
- Fonts: GT Era Display / GT Standard (licensed, absent) → fallbacks **Geist + Geist Mono** (type.css @import) + **Onest + Source Serif 4** (page-level Google Fonts link)
- Theme: warm paper — `--white:#FFF`, surfaces #F9F8F8→#D9D9D7, `--black:#0A0A0A`, `--accent:#2E5CFF`, semantic green/red

## Pages lifted (14)
index (benchmark home, 111KB DOM) · gallery (34KB) · jobs/{bad-move,bandstand,basin,broomwagon,carafe,compadre,good-creature,novaraai,off-you-go,ruckus,threatlane,vellum} (~90KB each)
All = real DOM body + real CSS chain (site.css→type.css→screens.css→page css) + real app JS (preloader, fdb data, shell, view/report). Verified 14×{1440,390}: sw exact, 0 errors, 0 unexpected 404s.

## Component inventory (carded in site-components)
- **fd-fluid-type** — type scale as `calc()` interpolation between 375/1440/1920 breakpoints; fs-h1 32→78px, text sizes fluid too
- **fd-design-tokens** — radius 8-20/pill, control heights 28/36/40, icon box 24/32, 4-surface warm ramp, shadow-chip/pop/lift/drag, ease cubic-bezier(.2,.7,.2,1), dur 150-900ms
- **fd-pill-btn** — black pill CTA `height=fs-text-m*lh-ui+2*space-12`, `--btn--line` outline variant, pill radius 999
- **fd-filter-chips** — sticky `.page-tools` bar: scrollable chip row (accent dot when active) + popover pickers (sort/layout/density), mobile → bottom-sheet `.catsel`
- **fd-gallery-grid** — `.grid` 4→8→12 col fluid margin/gap, `.works` cards with category chip + output count
- **fd-preloader** — fullscreen white preloader, film-strip tiles (`.pre-tile`), SVG line draws (`.preloader__lines`), video crossfade (webm→mp4), clip-path fold exit, localStorage once-per-session
- **fd-detail-viewer** — `.d-page` grid areas head/viewer/vbar/side/rank/report/info/fork; status pills (data-s=pass/minor/major tones), tagbox corner tag
- **fd-mobile-nav** — `.mhead` frosted bar + `.mnav__bar` bottom dock (4 cols) + `.mnav__panel` dark sheet
- **fd-footer-word** — `.foot` 123svh word-mark footer

## Notable techniques
- `isolation:isolate` + `overflow-clip-margin:border-box` on buttons
- `@starting-style` + `transition-behavior:allow-discrete` for popover enter/exit
- `color-mix()` alpha tokens (`--black-a08` etc.)
- Container-query units (`cqw`) in specimen frames
- view-transitions API (`@view-transition{navigation:auto}`)
- Preloader computes tile crops from data coords → canvas → dataURL hero fragment
