# Vinlabs Teknologi Indonesia (`vinlabs.id`) — Corporate Website

Production-ready corporate website for **Vinlabs Teknologi Indonesia** (`https://vinlabs.id`), built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Key Features

- **Bilingual Editorial Experience (`ID` / `EN`)**: Complete, sophisticated Bahasa Indonesia (default) and English copy with instant header switching and persistence.
- **Dark-First Futuristic Editorial Theme + Light Mode**: Deep charcoal (`#101216`), graphite (`#1C2229`), off-white (`#F2F3EE`), muted steel (`#8C9BAA`), and selective electric lime (`#D7FF64`) highlights with WCAG 2.2 AA contrast discipline.
- **Interactive 3D Connected Ecosystem Hero**: Custom HTML5 Canvas + SVG geometric 3D polyhedron with orbital nodes, data pulses, pointer parallax, and `prefers-reduced-motion` compliance.
- **Vinlabs Digital Universe**: Interactive SVG network topology illustrating interconnected capabilities with hover/tap/keyboard inspection.
- **Solution Explorer ("Build Your Solution")**: Transparent rule-based architecture configurator generating recommended architecture, scope phases, and one-click handoff to the Contact Form or WhatsApp.
- **Digital Maturity Assessment**: 6-dimension indicative diagnostic with live score visualization, per-dimension breakdown, recommendations, and lazy-loaded **PDF report export** (`jspdf`).
- **Editorial Case Studies & Behind the Build Engineering Journal**: Dedicated index and detail routes (`/projects`, `/projects/[slug]`, `/insights`, `/insights/[slug]`) with clearly marked editable sample templates and zero fabricated client metrics.
- **Multi-Step Contact Form + Real API Handler (`/api/contact`)**: 3-step validated inquiry form with anti-spam honeypot, rate limiting, server-side validation, Resend Email / Webhook delivery, and honest configuration feedback (no simulated success states).
- **SEO & Discoverability**: Dynamic XML sitemap (`/sitemap.xml`), `robots.txt`, dynamic favicon & Open Graph image, canonical URLs, and JSON-LD (`Organization`, `WebSite`, `Service`, `TechArticle`).

## Getting Started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and configure before deploying:

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical domain (default: `https://vinlabs.id`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Displayed contact email & `mailto:` fallback |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | International digits without `+` (e.g. `6281234567890`) for WhatsApp handoff |
| `RESEND_API_KEY` | Server-only | Enables real email delivery via Resend API on `/api/contact` |
| `CONTACT_FROM_EMAIL` | Server-only | Verified sender address for Resend (e.g. `Vinlabs <no-reply@vinlabs.id>`) |
| `CONTACT_TO_EMAIL` | Server-only | Destination inbox receiving project inquiries |
| `CONTACT_WEBHOOK_URL` | Server-only | Optional webhook endpoint (Slack, n8n, Make, CRM) receiving JSON inquiries |
| `CONTACT_WEBHOOK_SECRET` | Server-only | Optional secret header (`X-Vinlabs-Webhook-Secret`) sent with webhooks |

> **Important**: Never expose `RESEND_API_KEY` or `CONTACT_WEBHOOK_SECRET` with a `NEXT_PUBLIC_` prefix. If neither Resend nor Webhook is configured, `/api/contact` intentionally returns HTTP `503 DELIVERY_NOT_CONFIGURED` and offers Email/WhatsApp follow-up instead of faking success.

## CMS-Ready Content Architecture

All editable content is isolated in typed modules under `src/data/`, ready for direct updates or future migration to a headless CMS (Sanity, Strapi, Contentful, or MDX):

- `src/data/site.ts` — Company details, placeholders (office address, business hours, social links), navigation, Hero & About copy
- `src/data/services.ts` — 8 editable capability categories
- `src/data/universe.ts` — Vinlabs Digital Universe topology & node definitions
- `src/data/solution-explorer.ts` — Configurable rule-based recommendation matrix
- `src/data/industries.ts` — Target industry sectors
- `src/data/projects.ts` — Case studies (replace sample templates with verified client work)
- `src/data/journal.ts` — Behind the Build Engineering Journal essays
- `src/data/process.ts` — 6-stage engineering workflow
- `src/data/technologies.ts` — Editable 8-category technology stack
- `src/data/assessment.ts` — Digital Maturity Assessment questions & maturity bands
- `src/data/trust.ts` — Security standards & verified credibility placeholder slots

## Production Build & Verification

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```
