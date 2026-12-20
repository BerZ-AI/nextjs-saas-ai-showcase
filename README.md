# BERZ//LABS — Next.js SaaS, AI & Automation Agency Showcase

A high-conversion, agency-grade web application and interactive showcase engineered for **$5,000–$10,000+ Full-Stack, AI, and Automation** engagements. Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Vitest**, and packaged for both modern Node/Edge hosting and zero-config static deployment on **GitHub Pages**.

**Live Demo:** [https://ironncoder.github.io/nextjs-saas-ai-showcase/](https://ironncoder.github.io/nextjs-saas-ai-showcase/)

## Key Capabilities

- **Modern Dark Glassmorphic SaaS UI**: Obsidian dark palette, architectural grid overlay, radial ambient glows, and responsive glassmorphic cards.
- **Fixed-Scope Package Comparison Matrix**: Three transparent sprint tiers (*Launchpad Sprint*, *AI Growth Engine*, *Enterprise Automation*) with a filterable capability matrix that syncs directly with the quote estimator.
- **Real-Time ROI & Project Quote Estimator**: Interactive sliders and toggles for architecture tier, AI agent/RAG workflows, API/webhook integrations, delivery speed, and team labor savings—computing investment range, delivery timeline, payback period, and 12-month net ROI in real time.
- **Interactive Case Studies**: Switchable client blueprints featuring quantified business KPIs alongside step-by-step system architecture flows.
- **Webhook-Connected Lead & Quote Intake**: Configurable POST webhook endpoint (supports Zapier, Make, n8n, Slack, or custom REST APIs with optional `Authorization` header) plus a deterministic local demo mode and inspectable JSON payload preview.
- **Dual Packaging**: Runs as a standard Next.js application (`npm run dev` / `npm run build`) and exports a static GitHub Pages bundle into `docs/` (`npm run build:pages`).

## Tech Stack

- **Framework**: Next.js 16 (App Router, Static Export)
- **Language**: TypeScript (Strict)
- **Styling**: Tailwind CSS v4 + custom glassmorphism tokens
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library + jsdom

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run unit & integration verification tests
npm run test:run

# Run linter
npm run lint

# Build static GitHub Pages bundle into docs/
npm run build:pages
```

## Webhook Configuration

You can configure a default webhook URL at build time via environment variable:

```bash
NEXT_PUBLIC_WEBHOOK_URL=https://your-webhook-endpoint.example.com/intake
```

Or configure the endpoint and optional `Authorization` header directly in the UI under **Configure Webhook Endpoint** in the intake section. When no URL is set, the form operates in **Demo Mode** and renders the exact serialized JSON payload locally.

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Dark obsidian theme, grid & glassmorphism utilities
│   ├── layout.tsx           # Root metadata & typography
│   └── page.tsx             # Entry route
├── components/
│   ├── CaseStudies.tsx      # Interactive case studies (KPIs + Architecture Flow)
│   ├── Footer.tsx           # Studio footer
│   ├── Hero.tsx             # Hero section + live architecture blueprint card
│   ├── Navbar.tsx           # Sticky glassmorphic navigation
│   ├── PackageComparison.tsx# Tier cards + filterable capability matrix
│   ├── RoiCalculator.tsx    # Real-time quote & ROI engine
│   ├── ShowcaseApp.tsx      # Shared state orchestrator
│   └── WebhookContactForm.tsx# Configurable webhook intake form
├── lib/
│   ├── pricing.ts           # Pricing tiers, ROI formulas & case study data
│   └── webhook.ts           # URL validation, payload builder & POST dispatcher
└── test/
    ├── pricing.test.ts      # Unit tests for ROI & webhook logic
    └── showcase.test.tsx    # Integration tests for interactive UI flows
docs/                        # Pre-built static export for GitHub Pages
```
