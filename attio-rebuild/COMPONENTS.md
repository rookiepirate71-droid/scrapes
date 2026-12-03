# Attio.com teardown

Source: `firecrawl-attio/dom/*.dom.html` (10 pages, captured via `_dump-live.js` full-scroll).
Rebuild: `attio-rebuild/` on http://localhost:8433 — **production lift**.

## Stack

- Next.js App Router, `/_next/static/immutable/chunks/` — same family as Vercel/Resend
- Tailwind v4 + CSS-var design system (`--internal-color-*` semantic layers)
- Fonts (`/_next/static/media/`): **Inter Display** (variable, display weight), Inter (R/M/SB/B), **Tiempos Text** regular+italic, +1 variable face
- Heavy ad/tracker scripts in prod DOM (GTM, bing, fb, spotify pixels) — stripped by lift
- `<html>` carries theme classes + `data-scrolled` attr (nav overscroll bg swap, cosmetic)

## Design system

- **Type**: `font-display` = Inter Display semibold for heroes; h1 `clamp(64px,16px+5.33svh,80px)`, `leading:.95`, tracking `clamp(-2.4px,2.08px-.3733svh,-1.28px)`, optical `-0.15em` margin/padding compensation; `text-heading-md/lg` scale; Tiempos Text for editorial serif moments
- **Color**: full scales — black-0..900 (`#000`→`#a4adba` cool grays), white-100..400, blue-100..600 (`#e8f0ff`→`#245bc2`, accent `#266df0`); semantic layers primary/secondary/tertiary/accent × foreground/background; highlight pastels `#e5eeff #fff3cc #feecf3 #fdddea #febe8e`; changelog tag colors design `#00b5e6` / enhancement `#ab92f1` / feature `#72a4fb`
- Positioning: "The CRM for agentic revenue" / hero "Welcome to agentic revenue."

## Pages

index (17.6k px), pricing, product (thin — JS-gated), customers, about, careers, blog, security (SPA shell, renders 9.2k locally), templates, developers (3.1MB docs page).

## Verified

10 pages × {1440, 390}px: scrollWidth exact, heights match dumps, zero errors. Assets: 142 `/_next/static` + 15 css url() refs, 0 failures.
