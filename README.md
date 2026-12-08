# Rijal Umami (`rija.dev`) — Software Engineer Portfolio

[![CI](https://github.com/rizaadev/riza-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/rizaadev/riza-portfolio/actions/workflows/ci.yml)

Interactive full-stack web & mobile developer portfolio engineered with **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP + Motion**, and **Cloudflare Workers**.

- **Live Production URL:** https://rija-portfolio.rizaa.workers.dev
- **GitHub Profile:** https://github.com/rizaadev
- **Contact:** `rijalumami000@gmail.com` · WhatsApp `+62 895-3238-61966`

---

## Highlights & Architecture

- **Cloudflare Workers Edge Runtime (`worker/index.ts`):**
  - Serverless `POST /api/contact` brief intake with strict payload byte limits, honeypot anti-spam trap, structured JSON observability logs, and optional webhook forwarding (`CONTACT_WEBHOOK_URL`).
  - `HTMLRewriter` dynamic Open Graph & canonical metadata injection for deep-linked case studies (`?case=<id>`) and engineering notes (`?note=<id>`).
  - Edge security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
- **Performance & Core Web Vitals:**
  - Latin-only self-hosted variable fonts (`Bricolage Grotesque`, `Newsreader Italic`, `Plus Jakarta Sans`, `JetBrains Mono`).
  - Lazy-loaded interactive modals (`ProjectDetailModal`, `EngineeringNoteModal`, `CvPreviewModal`, `CommandPalette`) split out of the initial JS payload.
  - WebP-compressed media assets with below-the-fold `loading="lazy"`.
- **Bilingual (ID / EN) & Accessible Craft:**
  - Auto-detected Indonesian/English locale via timezone & browser language with manual toggle and `?lang=id|en` override.
  - Unified `useActiveSection` scroll-spy across the top Navbar and floating Chapter Progress Rail.
  - Full keyboard focus traps, `⌘K / Ctrl+K` command palette, `prefers-reduced-motion` parity, and `@media print` CV stylesheet.

---

## Project Structure

```text
├── cloudflare.config.ts        # Typed Cloudflare Workers + Static Assets config
├── worker/
│   └── index.ts                # Edge Worker: /api/contact, /api/health, Dynamic OG HTMLRewriter
├── public/
│   ├── assets/                 # WebP optimized portrait & studio visuals
│   ├── CV-Rijal-Umami.pdf      # ATS-friendly single-page A4 resume
│   ├── og-image.png            # Custom 1200x630 Open Graph preview card
│   ├── robots.txt              # Search crawler directives
│   ├── sitemap.xml             # Root & deep-link sitemap
│   ├── site.webmanifest        # Web app metadata
│   └── _headers                # Edge static asset cache & security headers
└── src/
    ├── __tests__/              # Vitest unit tests for data, SEO & Worker API
    ├── components/             # Modular sections, interactive workbench & lazy modals
    ├── context/                # Bilingual ID/EN LanguageProvider
    ├── data/                   # Portfolio content & shared Edge/Client SEO map
    ├── hooks/                  # Smooth scroll (Lenis), active section spy & reduced-motion
    └── types/                  # Strict TypeScript domain models
```

---

## Local Development & Verification

```bash
# Install dependencies
npm ci

# Start local dev server (Vite + Cloudflare Workers runtime)
npm run dev

# Run strict TypeScript check (app + node + worker)
npm run typecheck

# Run Vitest unit test suite
npm test

# Production build & Cloudflare deploy
npm run build
npm run deploy
```

### Optional Webhook Forwarding for `/api/contact`

To forward submitted project briefs directly to a Discord, Slack, or Telegram bridge webhook in addition to Cloudflare Workers Logs:

```bash
npx wrangler secret put CONTACT_WEBHOOK_URL --name rija-portfolio
```
