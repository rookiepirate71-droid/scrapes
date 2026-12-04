# Canva.com teardown

- **Source:** https://www.canva.com (scrapes: `firecrawl-canva/dom/`, 8 dumps)
- **Rebuild:** `canva-rebuild/` — http://localhost:8459 (serve.js)
- **Pages (8):** index (7,534px), pricing (6,598), features (8,930), about (7,576), news (4,585), learn (8,708), templates (6,818), pro (10,178)
  - `/blog`, `/customers`, `/enterprise`, `/careers` — SPA shell only (739KB, h=900, never hydrates headless); substituted /news, /learn, /templates, /pro.
- **Stack:** proprietary — `static.canva.com/web/*.ltr.css` + massive CDN asset mesh (`content-management-files.canva.com` 8.7k refs, `template.canva.com` 2.2k). All absolute, left as-is.
- **Type:** Canva Sans 64px/**400** hero + 32px/600 cards + script-layer font stack (Arabic/Noto/Vietnamese). See `canva-type-system`.
- **Color:** purple `#8b3dff` family + teal `#00c4cc` + navy `#151e82` + dark `#0f1015`. See `canva-palette`.
- **Verify:** 8 pages × {1440,390}px — scrollWidth exact, heights recorded.
- **Cards mined:** `canva-type-system`, `canva-palette`.
