# ADXverse Corporate Website (`apps/adxverse`)

Production foundation for **https://www.adxverse.com** — kept cleanly isolated from `apps/web` (AD Graphics & Company).

## Included in this build
- **Visual identity**: Monumental graphite, silver, white, and gold architecture hero with clean, text-free 3D CGI backdrop (`public/images/hero-architecture.jpg`), progressive CSS/pointer-tilt depth (respects `prefers-reduced-motion` and pauses offscreen), and an integrated 5-division glassmorphic deck.
- **Core & SEO routes**: `/`, `/about`, `/businesses`, `/businesses/adx-ai`, `/businesses/adx-growth`, `/businesses/adx-digital`, `/businesses/adx-nexus`, `/businesses/adx-studios`, `/industries`, `/projects`, `/insights`, `/locations/kolkata`, `/contact`, `/privacy-policy`.
- **Technical SEO / AEO / GEO**: Unique metadata & self-referencing canonicals, JSON-LD (`Organization`, `WebSite`, `Service`, `BreadcrumbList`), `/robots.txt`, `/sitemap.xml`, and `/llms.txt`.
- **ADX Bot MVP**: Grounded assistant widget (`components/chatbot/AdxBotWidget.tsx`) backed by `POST /api/bot` with approved local knowledge retrieval, env-configurable Gemini/OpenAI server-side calls, deterministic grounded fallback when no API key is configured, rate limiting, and explicit consent-based lead handoff.
- **Lead intake**: Validated `POST /api/enquiries` with honeypot anti-spam protection, Zod validation, attribution fields, and optional `ADX_LEAD_WEBHOOK_URL` forwarding.

## Verified Business Contact Details
- **Address:** 170/1 AJC Bose Road, Kolkata 700014, West Bengal, India
- **Phone & WhatsApp:** `+91 93303 88612`
- **Emails:** `contact@adxverse.com` (public), `altamash@adxverse.com` (direct)

## Local development
```bash
cd apps/adxverse
cp .env.example .env.local
npm install
npm run dev
```

Runs on `http://localhost:3002`.

## Verification commands
```bash
npm run typecheck
npm run lint
npm run build
```
