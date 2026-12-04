# Intercom.com teardown

- **Source:** https://www.intercom.com (scrapes: `firecrawl-intercom/dom/`, 7 dumps via `_svc-scrape.js`)
- **Rebuild:** `intercom-rebuild/` — http://localhost:8464 (serve.js)
- **Pages (7):** index (1.8MB DOM), pricing (1.7MB), customers (2MB), about (2.4MB), blog, live-chat, early-stage
  - `/product` → prod 404 shell; substituted /live-chat + /early-stage (real product pages).
- **Stack:** Next.js App Router `/_next/static/immutable/` — BUT stylesheets are **React 19 float-hoisted**: zero `<link rel=stylesheet>`; all CSS lives inline in `<style data-precedence="next" data-href="…">` blocks (data-href space-joins multiple chunk paths). Lift = carry head verbatim; nothing external needed for css.
- **Images:** `/_next/image?url=` + custom `/ims-image?url=` optimizers — serve.js decodes `url=` param: local `/_next/...` paths → assets dir; absolute `cdn.sanity.io` → live proxy.
- **Fetch fails:** 56 of 113 phase1 refs were deploy-rotated JS chunks (scripts stripped anyway); fonts/media that mattered fetched fine + 1 manual backfill (`api-error.*.jpg`).
- **Type:** Saans 64px/400 ls-2.4px + Serrif/MediumLL/SaansMono family. See `intercom-type-system`.
- **Color:** `#ff5600` orange + `#000ce1` blue duo on `#fbfbf9`. See `intercom-palette`.
- **Verify:** 7 pages × {1440,390}px — scrollWidth exact except about (1425/375 fixed container, prod behavior); 0 broken, 0 unexpected 404s, 0 errors.
- **Cards mined:** `intercom-type-system`, `intercom-palette`.
