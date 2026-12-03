# ether.dev — Frontend Scrape & Component Inventory

Scraped 2026-12-03 via local Firecrawl (`localhost:3002`) + its bundled Playwright service
(`wait_after_load: 9000`, since the SPA keeps a loader up for several seconds).

## Files

- `pages/*.dom.html` — fully rendered DOM per page (post-JS)
- `pages/*.rawhtml.html` + `.json` — Firecrawl API scrape output (shell HTML + metadata)
- `assets/` — all 48 JS/CSS/media assets referenced by the pages
- `home-probe.json`, `home-wait.json` — raw Firecrawl responses

## Pages (from sitemap.xml — complete site)

| Page | Rendered DOM |
|---|---|
| `/` (home / product marketing) | index.dom.html — 205 KB |
| `/contact/` | contact.dom.html — 52 KB |
| `/blogs/introducing-ether/` | blogs_introducing-ether.dom.html — 830 KB |
| `/policies/terms/` | policies_terms.dom.html — 111 KB |
| `/policies/privacy/` | policies_privacy.dom.html — 62 KB |

## Tech stack (detected from bundles)

- **Vite** build (hashed `/assets/index-*.js` chunks, `preload.config`)
- **React** (`createRoot`/`hydrateRoot`, `jsx` runtime calls)
- **Radix UI** primitives (component chunk naming `*.es-*.js`)
- **Tailwind CSS** (`--tw-*` vars in `index-CTynp-rM.css`, 189 KB)
- **Lottie** animations (`lottie-BGgr3gIt.js`)
- Google Identity Services (`accounts.google.com/gsi/client` — "Sign-in through Google Workspace")
- Boomerang/mPulse RUM analytics (`s.go-mpulse.net`)
- Fonts served from `b.zmtcdn.com` (Zetawoff2)

## Component inventory

### UI primitives (dedicated JS chunks = lazy-loaded Radix-style components)

| Chunk | Component |
|---|---|
| `Switch-DxAJXPdW.js` | Toggle switch |
| `Input-CrYKPfYb.js` | Text input |
| `Textarea-CePTxzpZ.js` | Textarea |
| `Collapsible-rrhs0wTC.js` | Collapsible section |
| `Tooltip-a1UV47yX.js` | Tooltip |
| `Minus.es` / `Plus.es` | Accordion/collapsible icons |
| `CaretDown.es`, `Question.es`, `Plugs.es` | Icons |
| `ChartLine.es`, `MegaphoneSimple.es`, `SquaresFour.es`, `UsersThree.es` | Feature icons ( phosphor-style `.es` icon set) |

### Hooks / utils (own chunks)

`use-in-view`, `useDebounce`, `useClickedOutside`, `useEscapeKey`,
`use-reduced-motion`, `resolve-elements`, `time`, `string`, `preload.config`,
`landingPageService` (API client for the marketing backend)

### Page-level components observed in rendered DOM

- **Nav** — logo + links: Possibilities, Connectors, Security (+ sign-in)
- **Hero** — h1 "The AI operating system organizations run on" + app/agents/workflows tab switcher
  (aria: "Show Apps", "Show Agents", "Show Workflows") + template cards
  (Resume screener, Invoice checker, Refund replies)
- **Dashboard mock** ("Ether app preview") — KPI cards (Budget vs spend,
  Product triage, Month-end report), live-stream pause control, event filters,
  identity-provider switcher (Slack/Salesforce/HubSpot access), spend-limit cards
  (Max Hawthorne, Marketing Ops, Weekly Digest, Sales monthly limits),
  guardrail toggles (Mask personal data, Block external email),
  deployment targets (AWS, Azure, Google Cloud, OpenAI)
- **Governance section** — Audit trail/Activity analytics/Roles and teams/
  Connector rules/Spend limits cards
- **Use-case tabs** — "Use cases" segmented control
- **FAQ accordion** — Collapsible-based Q&A
- **Contact form** — full name, job title, work email, phone (country picker +
  number), company name, range select, free-text "what do you want to build"
- **Blog post** — long-form article layout with h2/h3 structure, pull stats
  ("Nine months live at Eternal", "Time given back"), comparison table ("How Ether compares")
- **Legal pages** — prose + definitions lists, table-of-contents style headings
- **Footer** — © line + Terms / Privacy links

## Notes

- Firecrawl's default engine-quality check rejects every ether.dev page
  (`isLongEnough: false` — thin SSR shell), so `/v2/crawl` returns 0 pages and
  `/v2/scrape` fails unless `formats` is limited to `["html"]`.
- The `rawHtml` format returns the *rendered* DOM but snapshots before the
  loader finishes; the playwright-service's `wait_after_load` was required for
  real content. `actions`/`wait` are not supported without fire-engine.
