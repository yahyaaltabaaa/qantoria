# AGENTS.md — Qantoria Engineering & Product Constitution

> **Project:** Qantoria (`https://qantoria.com`) — Modern Boutique Syria Travel Agency & Interactive Planning Platform  
> **Primary Reference Docs (Always Read First):**
> - `BRAND_IDENTITY.md` (Visual identity, Flowing Ribbon Q logo, colors, typography, motion)
> - `SITEMAP_AND_FEATURES.md` (Routes, i18n rollout, 4 interactive tools, country corridors, packages, lead funnel)
> - `.cursor/rules/*.mdc` (Scoped engineering, Tailwind v4 RTL, GSAP/CWV, SEO/i18n, and Maps/Tools rules)

---

## 1. Mission & Product Positioning
Qantoria is a **world-class modern travel agency** offering curated Syria travel packages, private/small-group tours, airport & border transfers, boutique hotel partnerships, and visa assistance — powered by 4 free interactive planning tools that act as SEO magnets and high-converting lead generators.
- **Monetization (Zero-Stripe Reality):** Never integrate Stripe or PayPal. All conversions flow through **structured WhatsApp booking links** (`wa.me`) and our **Cloudflare Worker `/api/inquiry`** endpoint (forwarding leads to Telegram Bot + Email with Turnstile spam protection).

---

## 2. Locked Tech Stack (Zero-Cost Commercial Hosting)
- **Framework:** `Astro` (latest stable, static-first SSG + Astro Content Layer with TypeScript & Zod).
- **Styling:** `Tailwind CSS v4` (`@theme` tokens in `src/styles/global.css`, full LTR & RTL logical properties).
- **Hosting & Edge API:** `Cloudflare Workers Static Assets` (via `wrangler.jsonc`) connected to GitHub. Never use Vercel-specific adapters.
- **Motion Stack:** `GSAP` (`ScrollTrigger`, `SplitText`, `DrawSVG`, `MorphSVG`, `Inertia`) + `Lenis` (synced to `gsap.ticker`) + `Astro View Transitions` + `Motion` (interactive islands only).
- **Maps:** `MapLibre GL JS` + `OpenFreeMap` vector tiles (100% free commercially, no API key).
- **Images & Media:** Local optimized assets + `Wikimedia Commons` (open licenses with attribution metadata) rendered via Astro `<Picture>` (`avif`, `webp`).

---

## 3. Critical Logo & Brand Asset Rule
- **NEVER** use the `2.75 MB` wrapper `qantoria-primary.svg` or `1.33 MB` `qantoria-symbol.svg` directly in `<header>`, `<footer>`, or inline HTML — they wrap large base64 PNGs and will destroy LCP.
- **Use instead:**
  - `public/brand/qantoria-logo.svg` (23 KB true pure vector paths for GSAP logo animation), **OR** a compressed `<= 15 KB` WebP/AVIF navbar export (`320px` width) of `qantoria-primary-transparent-3x.png`.
  - Keep `qantoria-app-icon-1024.png` and `qantoria-primary-cream-3x.png` strictly for generating `favicon.ico`, `apple-touch-icon.png`, manifest icons, and `og:image` social previews.

---

## 4. Standard Repository Structure
```text
/
├── AGENTS.md
├── BRAND_IDENTITY.md
├── SITEMAP_AND_FEATURES.md
├── wrangler.jsonc
├── astro.config.mjs
├── .cursor/rules/
│   ├── 01-architecture-astro-cloudflare.mdc
│   ├── 02-design-tailwind-rtl.mdc
│   ├── 03-motion-gsap-cwv.mdc
│   ├── 04-seo-i18n-schema.mdc
│   └── 05-tools-maps-leads.mdc
├── public/
│   ├── brand/                 # Optimized logos, favicons, OG image
│   └── robots.txt
└── src/
    ├── styles/global.css      # Tailwind v4 @theme tokens
    ├── i18n/                  # locales.ts, ui strings, rtl helpers
    ├── content/               # Astro Content Collections (packages, destinations, corridors, blog)
    ├── data/                  # visa-rules.json, currency-rates.json, sim-plans.json
    ├── layouts/               # BaseLayout.astro (SEO, hreflang, Lenis, ViewTransitions)
    ├── components/
    │   ├── common/            # Header, Footer, WhatsAppCTA, LangSwitcher
    │   ├── seo/               # JsonLd.astro, MetaHead.astro
    │   ├── packages/          # PackageCard, ItineraryTimeline, BookingDrawer
    │   ├── maps/              # SyriaMap.tsx (MapLibre + OpenFreeMap, client:visible)
    │   └── tools/             # TripPlanner, VisaChecker, SypConverter2026, SimComparator
    ├── scripts/               # lenis.ts, animations.ts, whatsapp.ts
    └── pages/
        ├── index.astro        # Clean redirect / gateway to /en/
        └── [lang]/            # All localized pages
```

---

## 5. Non-Negotiable Engineering Guardrails
1. **Milestone Discipline:** Implement only the active Milestone requested by the user. Keep components small, typed, and modular.
2. **Core Web Vitals First:** Target Lighthouse Performance ≥ 95, LCP ≤ 1.8s, CLS = 0.00, INP ≤ 150ms. Never hide LCP hero elements with `opacity: 0` before JS executes.
3. **Strict RTL Parity:** Every component must work identically in `dir="ltr"` and `dir="rtl"` using Tailwind logical properties only.
4. **Zero Hardcoded Secrets:** Keep Telegram bot tokens, chat IDs, WhatsApp numbers, and Turnstile keys in `.env` / Cloudflare Worker secrets (`wrangler secret put`).
5. **Verification Before Done:** Run `npm run check` (TypeScript + Astro check) and `npm run build` after every milestone; fix all type and build errors before reporting completion.
