# ClickUp.com teardown

- **Source:** https://clickup.com (scrapes: `firecrawl-clickup/dom/`, 8 dumps, all real — `<title>` grep hits SVG "Back Button", real titles fine)
- **Rebuild:** `clickup-rebuild/` — http://localhost:8480 (serve.js)
- **Pages (8):** index, pricing, teams, about, blog, customers, platform, enterprise
- **Stack:** Next.js `/_next/static/` css+chunks; images decoded via `/_next/image?url=` → `/assets|images|...` pass + content-dir pass (`_fetch-imgs.js`), `/assets/experiments/*` sprite manual.
- **Type:** Plus Jakarta Sans 80px/700 + fractional 650 weights + Inter/Shantell/Mono. See `clickup-type-system`.
- **Color:** most colorful chrome mined — `#6647f0`/`#0091ff`/`#ff02f0`/`#ed5f00` spectrum on neutral ramp. See `clickup-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact (1425 = prod fixed container, blog 1440), 0 unexpected 404s (1 stale `[...slug]` chunk is prod-rotated), broken imgs = bing tracker + blob video only.
