# Flow Analytics

**A production-oriented SaaS analytics platform for digital agencies — featuring a hardened server-side AI proxy, dual-environment data layer, and a four-tier subscription model with runtime feature gating.**

[Live demo](https://flow-analytics.replit.app/) · [Architecture](docs/architecture.md) · [AI server](server/aiHandler.ts) · [Data migration](supabase/migrations/20240101000000_initial_schema.sql) · [Screenshots](#screenshots) · [Local development](#local-development)

> **Scope of the demonstration:** Dashboard and integration views can use simulated or fallback data. The AI chat handler includes a fixed demonstration dashboard context, and model-generated insights require human review. Demo authentication and client-side plan gates are not substitutes for server-side authorization. See [architecture](docs/architecture.md) for the existing implementation details and checkout limitations.

---

## Overview

Digital agencies managing multiple clients waste hours pulling data from disconnected sources, building reports manually, and switching between tools. Flow Analytics consolidates that work into a single platform: real-time dashboards, AI-generated executive summaries, client management, ROI modelling, competitor benchmarking, and white-label reporting — all running behind a subscription system that enforces plan limits at the application layer.

The codebase is designed to demonstrate a complete, production-oriented SaaS stack: a secure Express backend that proxies LLM calls without exposing credentials, a typed Supabase schema with row-level security, and a React context architecture that gates features based on subscription tier across the entire frontend.

**Designed for:** Digital agencies managing multiple client accounts, performance marketing teams, and SaaS founders evaluating a reference architecture for analytics tooling.

**Business problem solved:** Replaces manual, error-prone reporting cycles with an automated, AI-augmented workflow that surfaces actionable insights inside the platform — reducing the time from raw data to client-ready output.

---

## Live Demo

**[https://flow-analytics.replit.app/](https://flow-analytics.replit.app/)**

Demo credentials are available at `/demo-credentials` inside the app.

---

## Key Features

- **AI Chat Assistant** — Server-side Claude (Anthropic) proxy; users ask analytics questions in natural language; the chat handler includes a fixed demonstration dashboard context.
- **Automated Dashboard Insights** — AI-generated insight cards that flag anomalies, trends, and opportunities without manual prompting.
- **Executive Report Summaries** — One-click AI narrative generation over selected analytics periods.
- **Multi-Tier Subscription System** — Four plans (Starter → Pro → Enterprise → Agency Plus) with per-plan feature gating, API call limits, and seat caps enforced at the context layer.
- **Client Management** — Full CRUD client roster with status tracking, per-client analytics views, and activity history.
- **Advanced Analytics** — Revenue cohorts, funnel analysis, conversion attribution, and segment-level breakdowns powered by Recharts.
- **Real-Time Monitoring** — Live metric stream with configurable alert thresholds.
- **Competitor Analysis** — Side-by-side benchmark comparisons across tracked competitors.
- **ROI Calculator** — Interactive calculator with payback-period modelling and annual savings projection.
- **API Marketplace** — Integration directory listing available data connectors with connection state management.
- **White-Label Settings** — Brand customisation layer for agency resellers.
- **Stripe Billing Integration** — Subscription plan checkout via `@stripe/stripe-js` with plan-limit enforcement throughout the app.
- **Industry Landing Pages** — Vertical-specific landing pages (e.g. e-commerce) for conversion-focused marketing.

---

## Technical Architecture

### Frontend
React 19 single-page application built with Vite. Routing via React Router v6 with protected route guards. UI built on Radix UI primitives styled with Tailwind CSS v4. Animations via Framer Motion. Charts via Recharts. Form validation via React Hook Form + Zod.

State is managed through three React Contexts: `MemoryAuthContext` (authentication), `SubscriptionContext` (plan limits and feature gating), and component-local state for page-specific data.

The app lazy-loads route-level components via a `LazyWrapper` to keep the initial bundle small across 22 routed pages.

### Backend
Express server (`server/prod.ts`) serves the Vite production build as static files and mounts all API routes under `/api/*`. In development, the same handler logic runs as a Vite plugin (`server/vitePlugin.ts`), keeping dev and prod behaviour in sync without a separate dev server process.

### Database
Supabase (PostgreSQL) is the intended production data layer. The codebase includes a full Supabase client (`src/lib/supabase.ts`) with a typed schema covering eight tables: `profiles`, `clients`, `analytics_data`, `subscriptions`, `payment_methods`, `invoices`, `usage_records`, and `plan_limits`. A SQL migration file at `supabase/migrations/20240101000000_initial_schema.sql` reconstructs the full schema, including row-level security policies, on any fresh Supabase project. An in-memory fallback (`src/lib/memoryDatabase.ts`) enables fully offline demo operation without a live database connection.

### Authentication
Hybrid auth: `MemoryAuthContext` provides session-based in-memory auth (demo/dev mode). The Supabase client is wired for a production swap to Supabase Auth with row-level security.

### AI / Automation
`server/aiHandler.ts` is the core AI orchestration layer. It:
- Proxies all LLM calls to Anthropic Claude server-side — the API key never reaches the browser.
- Implements request body-size capping, output token clamping, and opaque error messages. These controls bound portions of requests and responses; they do not prevent prompt injection or replace authentication and rate limiting.
- Exposes three endpoints: `/api/chat` (interactive assistant), `/api/insights` (dashboard insight generation), `/api/summary` (report narrative generation).
- A `/api/ai-status` endpoint reports provider availability without exposing the key.

### External Integrations
| Service | Status | Purpose |
|---|---|---|
| Anthropic Claude | Live | AI chat, insights, summaries |
| Supabase | Configured (client present) | Database + auth |
| Stripe | Configured (client present) | Subscription checkout |

> **Note on Stripe price IDs:** The plan definitions in `src/lib/stripe.ts` use placeholder price IDs (e.g. `price_pro_monthly`). Live checkout requires replacing these with real Stripe Price IDs from your Stripe dashboard. The UI, plan-limit enforcement, and subscription context all work without them.

The Integrations page supports additional provider connections (Google Analytics, Facebook Ads, etc.) with connection state management; data from those providers is currently simulated.

### Deployment
Vite builds the frontend to `dist/`. The Express server serves `dist/index.html` for all non-API routes (SPA catch-all). Deployed on Replit Autoscale. Start command: `tsx server/prod.ts`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19, TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4, Radix UI |
| Animation | Framer Motion |
| Charts | Recharts |
| Forms | React Hook Form, Zod |
| Icons | Lucide React |
| Server | Express (Node.js), tsx |
| AI | Anthropic Claude SDK |
| Database | Supabase (PostgreSQL) |
| Payments | Stripe (`@stripe/stripe-js`) |
| Routing | React Router v6 |
| Linting | ESLint, TypeScript ESLint |

---

## How It Works

1. **Visitor lands on the marketing site** — views the feature overview, pricing tiers, ROI calculator, and industry-specific landing pages.
2. **User registers or uses demo credentials** — `MemoryAuthContext` creates a session; subscription tier is loaded into `SubscriptionContext`.
3. **Dashboard loads** — analytics data is fetched (live Supabase or in-memory fallback); AI insight cards are generated server-side via `/api/insights`.
4. **User interacts with AI Chat** — messages are sent to `/api/chat`; the server constructs a context-aware prompt, calls Claude, and returns a JSON response. The API key is never exposed to the client.
5. **User manages clients** — adds, edits, and filters client accounts; per-client analytics views render from the same data layer.
6. **Subscription upgrade** — user selects a plan on the Pricing page; Stripe checkout is initiated; plan limits in `SubscriptionContext` update to reflect the new tier, gating features throughout the UI.
7. **White-label or API marketplace access** — gated behind Enterprise/Agency Plus tiers, enforced by the subscription context.

---

## Screenshots

![Flow Analytics landing page](docs/screenshots/landing.png)

*Landing page — AI-powered analytics platform overview and CTA*

![Analytics dashboard](docs/screenshots/dashboard.png)

*Dashboard — real-time client KPIs, revenue trend, and traffic sources*

![AI-powered analytics](docs/screenshots/ai-analytics.png)

*AI Analytics — automated insight cards, predictive models, and advanced segments*

![ROI calculator](docs/screenshots/roi-calculator.png)

*ROI Calculator — interactive payback-period modelling and annual savings projection*

![Data integrations](docs/screenshots/integrations.png)

*Integrations — connect Google Analytics, Facebook Ads, Stripe, LinkedIn Ads, and more*

---

## Local Development

**Prerequisites:** Node.js 18+, npm

```bash
# 1. Clone the repository
git clone https://github.com/ProdigyProjectStudios/flow-analytics.git
cd flow-analytics

# 2. Install dependencies
npm install

# 3. Copy the environment template and fill in your values
cp .env.example .env

# 4. Start the development server
npm run dev
```

The app runs at `http://localhost:5000`. The Vite plugin mounts the AI API handlers in dev mode — no separate backend process required.

**Production build:**

```bash
npm run build
npm start
```

---

## Environment Variables

Copy `.env.example` to `.env` and supply values for the services you want active. The app runs in demo mode without any variables set.

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | For AI features | Anthropic API key (server-side only, never exposed to client) |
| `VITE_SUPABASE_URL` | For live database | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | For live database | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | For admin operations | Supabase service role key (server-side only) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | For payments | Stripe publishable key |
| `VITE_GOOGLE_API_KEY` | Optional | Google API key for the integrations connector demo |
| `VITE_OPENAI_API_KEY` | Optional | OpenAI key for the integrations connector demo |
| `SESSION_SECRET` | For production auth | Secret used to sign sessions |
| `PORT` | Optional | Server port (default: `5000`) |

---

## Project Structure

```
flow-analytics/
├── server/
│   ├── prod.ts            # Express production server + API router
│   ├── aiHandler.ts       # Claude AI proxy (chat, insights, summaries)
│   └── vitePlugin.ts      # Dev-mode Vite plugin (mirrors prod API)
├── supabase/
│   └── migrations/        # SQL migration files for Supabase schema setup
├── src/
│   ├── App.tsx            # App root: routing, auth gating, context composition
│   ├── pages/             # 22 route-level page components
│   ├── components/
│   │   ├── layout/        # Navigation
│   │   └── ui/            # Radix UI / Shadcn component library
│   ├── contexts/
│   │   ├── MemoryAuthContext.tsx     # Session auth context
│   │   └── SubscriptionContext.tsx  # Plan limits + feature gating
│   ├── lib/
│   │   ├── ai.ts                    # Client-side AI fetch helpers
│   │   ├── memoryDatabase.ts        # In-memory data layer (demo/offline)
│   │   ├── stripe.ts                # Stripe client + plan definitions
│   │   ├── supabase.ts              # Supabase client + typed schema
│   │   └── memorySubscription.ts    # Subscription state helpers
│   └── hooks/             # Custom React hooks
├── docs/
│   ├── architecture.md    # Full architecture reference with Mermaid diagram
│   └── screenshots/       # App screenshots
├── public/                # Static assets
├── .env.example           # Environment variable template
├── vite.config.ts         # Vite + Tailwind configuration
└── package.json
```

---

## Technical Highlights

**Server-side AI proxy with security hardening.** `server/aiHandler.ts` enforces request body-size limits, clamps output tokens, sanitises error messages before returning them to the client, and keeps the Anthropic API key entirely server-side. These measures reduce credential exposure and bound request and response sizes; they do not eliminate prompt injection or guarantee a cap on total usage costs.

**Dual-environment data layer.** The app runs identically with a live Supabase backend or a fully in-memory store. The abstraction allows demo deployments with zero external dependencies while keeping the production data path clean. Supabase's typed schema is generated and committed, so type errors surface at compile time if the schema drifts.

**Subscription-aware feature gating via React Context.** `SubscriptionContext` loads plan limits on auth and exposes `isFeatureAvailable()` and `canAddFeature()` helpers consumed throughout the component tree. Plan changes propagate instantly without page reloads.

**Dev/prod API parity via Vite plugin.** Rather than running a separate Express process in development, `server/vitePlugin.ts` mounts the same handler functions as Vite middleware. This eliminates a class of "works in dev, breaks in prod" bugs that typically arise from separate dev proxy configurations.

**Component-level lazy loading across 22 routes.** `LazyWrapper` wraps all page imports with `React.lazy` and `Suspense`, keeping the initial parse budget low regardless of total page count.

**Tiered pricing model with four distinct plans.** Each plan defines both feature flags and numeric limits (seats, API calls, dashboards, data retention) in a single `SUBSCRIPTION_PLANS` object (`src/lib/stripe.ts`), making plan changes a single-file edit that automatically propagates to the UI and enforcement logic.

---

## Author

**Aaron Archer**
AI-Native Full-Stack & Systems Engineer
Portfolio: [https://digitalprodigy.dev](https://digitalprodigy.dev)

---

## Usage

This repository is published as a portfolio project demonstrating production-oriented SaaS architecture patterns. You are welcome to study and reference the code. Please do not deploy it commercially or republish it as your own work without permission.
