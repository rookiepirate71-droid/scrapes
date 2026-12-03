# linear.app — teardown notes (in progress)

Target: https://linear.app — canonical premium dark SaaS marketing site.
Pipeline: dom-scrape.js (playwright-service :3003) → `dom/*.dom.html` (14 pages).
Assets: `assets/css/` = all 68 Next.js CSS chunks (562KB, hashed class names preserved — mine these for real values); `assets/fonts/` = InterVariable + Berkeley-Mono-Variable.

## Stack
Next.js App Router, CSS modules (obfuscated `TZTsQG_`, `b-30Va_` prefixes), React Server Components payloads inline. Images via `webassets.linear.app` imgix CDN (lazy — few in initial DOM).

## Homepage anatomy (index.dom.html)
1. `header.TZTsQG_header` — fixed nav: logo + links + CTA
2. Hero: "Powering the companies building the future" + sub "A new species of product tool…" + **interactive app-UI stage** (the Linear app itself, tab-driven)
3. `b-30Va_rootHomepage` ×4 — product scenes: **Intake and integrations** / **Planning and monitoring** / **AI and automations** / **Build, review, and ship** — each = left copy (h3 + "Learn more →") + right live app mockup (issue lists, roadmap calendar, agent chat, PR review)
4. Purpose-built trio: "Purpose-built Linear is shaped by…" / "Powered by agents…" / "Designed for speed…" (Fig 0.1–0.3 annotations)
5. `Ey56KW_container#customers` — customer logo wall
6. `dYXc1G_homepagePrefooter` + `footer.Jmh1Wq_footer`

## Design language (from CSS chunks — to be mined)
- Inter Variable (UI) + Berkeley Mono (code/labels)
- Near-black canvas, hairline borders `#ffffff14`, restrained radius, dense app-UI aesthetic
- Product UI IS the design: real issue rows, status chips, avatars — rebuild approximates with simplified DOM mockups (same approach as lando GL/Rive stand-ins)

## Other pages scraped
dom/: pricing, changelog (2MB — huge), about, method, ai, enterprise, security, customers, switch, download, contact, now, build (batch 2 running).

## Status: ALL 14 PAGES BUILT ✓ (index, pricing, changelog, customers, about, download, contact, security, now, method, ai, enterprise, build, switch) — verified clean at :8426

## Rebuild plan
- `linear-rebuild/` — serve.js + _gen.js pattern (proven on lando/hermes)
- Phase 1: tokens (colors/spacing/type from CSS chunks) + nav + hero + purpose-built trio + footer
- Phase 2: product-UI scenes (simplified DOM recreations of the 4 tab panels)
- Phase 3: pricing/changelog/about subpages
- Every verified pattern → card in site-components

## Fidelity upgrade (latest)
- Homepage product scenes are now the REAL lifted DOM (`_scenes/scene{0-3}.html`, 216KB) rendered with ALL 68 production CSS chunks linked in `<head>` — pixel-faithful app-UI mockups, not approximations.
- Fixes needed: `html,body{overflow-x:clip!important;background:#010102!important}` (prod CSS resets body bg to transparent) + `.qM9FAa_col{max-width:100%}` (scene column overflowed 69px).
- Chrome (nav/hero/purpose/customers/footer) remains hand-built on site.css; scenes use prod classes.

## Full-site lift (final)
- ALL 14 pages are now 100% production DOM: `_lift-pages.js` slices each rendered DOM (isolation wrapper → footer/sprite-set, scripts stripped) into `_pages/<name>.body.html`; `_extract-css.js` dumps each page's live `document.styleSheets` into `_pages/css/<name>.css`; `_build-real.js` assembles final html (data-theme=dark + 68 static chunks + per-page runtime.css).
- Verified: 14 pages × {1440,390}px — scrollWidth exact, zero page errors, real type scale (method h1 128px, switch 118px).
- /switch is a legacy standalone page (j7hy1W_ classes, no footer) — sliced to sprite-set boundary.
- Hand-built approximations in _gen.js are superseded by lifted pages; _gen.js still emits index.html + fallback templates.
