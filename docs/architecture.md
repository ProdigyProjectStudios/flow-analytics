# Flow Analytics — Architecture

This document describes the actual system architecture as implemented in the codebase. It is intended for engineers evaluating the project or contributing to it.

---

## System Overview

Flow Analytics is a full-stack SaaS analytics platform. The production stack is:

- **Frontend:** React 19 SPA served as static files
- **Backend:** Express HTTP server handling API routes and static serving
- **AI layer:** Server-side Anthropic Claude proxy (key never reaches the browser)
- **Database:** Supabase (PostgreSQL + RLS) with a fully functional in-memory fallback for demo operation
- **Billing:** Stripe client integration with four-tier subscription model

The same codebase runs in two modes — **demo mode** (no external services required, in-memory data) and **production mode** (Supabase + Stripe + Anthropic all live).

---

## Architecture Diagram

```mermaid
graph TD
    Browser["Browser (React SPA)"]

    subgraph "Express Server (prod.ts)"
        Static["Static File Handler\n(dist/)"]
        API_Chat["POST /api/chat"]
        API_Insights["POST /api/insights"]
        API_Summary["POST /api/summary"]
        API_Status["GET /api/ai-status"]
    end

    subgraph "AI Layer (aiHandler.ts)"
        BodyCap["Body Cap\n64 KB max"]
        TokenClamp["Token Clamp\n64–2048"]
        MsgSanitise["Message Sanitiser\n8000 char limit"]
        ClaudeSDK["Anthropic SDK\nclaude-sonnet-4-6"]
    end

    subgraph "Frontend Contexts"
        AuthCtx["MemoryAuthContext\n(session auth)"]
        SubCtx["SubscriptionContext\n(plan limits + gating)"]
    end

    subgraph "Data Layer"
        SupabaseDB["Supabase\n(PostgreSQL + RLS)"]
        MemDB["In-Memory Store\n(demo / offline)"]
    end

    Stripe["Stripe\n(checkout client)"]
    Anthropic["Anthropic API"]

    Browser -->|"static assets"| Static
    Browser -->|"API calls (no key)"| API_Chat
    Browser -->|"API calls (no key)"| API_Insights
    Browser -->|"API calls (no key)"| API_Summary
    Browser -->|"status check"| API_Status

    API_Chat --> BodyCap --> TokenClamp --> MsgSanitise --> ClaudeSDK --> Anthropic
    API_Insights --> BodyCap --> ClaudeSDK
    API_Summary --> BodyCap --> ClaudeSDK

    Browser --> AuthCtx
    Browser --> SubCtx
    AuthCtx -->|"production"| SupabaseDB
    AuthCtx -->|"demo mode"| MemDB
    SubCtx -->|"reads limits"| MemDB

    Browser -->|"checkout"| Stripe
```

---

## Frontend

**Framework:** React 19, TypeScript, Vite 6

**Routing:** React Router v6. Routes are split into public (marketing pages) and protected (app pages). `ProtectedRoute` redirects unauthenticated users to `/login`.

**State management:** Three React Contexts compose at the app root:

| Context | Responsibility |
|---|---|
| `MemoryAuthContext` | User session: sign-in, sign-up, sign-out, profile. In demo mode stores state in `let` variables; in production swaps to Supabase Auth. |
| `SubscriptionContext` | Loads the current subscription and plan limits on login. Exposes `isFeatureAvailable(feature)` and `canAddFeature(feature, currentCount)` helpers, which are consumed throughout the component tree to gate UI elements and routes. |

**Code splitting:** `LazyWrapper` wraps every route-level page with `React.lazy` + `Suspense`. The initial bundle parses once; pages are fetched on first navigation.

**UI:** Radix UI primitives with Tailwind CSS v4. Animation via Framer Motion. Charts via Recharts. Forms via React Hook Form + Zod for schema-validated inputs.

**22 routed pages:**

| Type | Pages |
|---|---|
| Public / Marketing | Home, Features, Pricing, About, Industries, E-commerce Landing, ROI Calculator, Demo Credentials |
| Auth | Login, Register |
| App (protected) | Dashboard, AI Chat, Advanced Analytics, Real-Time Monitoring, Clients, Billing, Integrations, API Marketplace, Competitor Analysis, White-Label Settings, Splash Demo |

---

## Backend / API Layer

**Production server:** `server/prod.ts` — Express application that:
1. Mounts the four AI API endpoints from `aiHandler.ts`
2. Serves the `dist/` static build
3. Catches all remaining routes with an `index.html` fallback for SPA routing

**Development parity:** `server/vitePlugin.ts` mounts the same handler functions as a Vite plugin. This means the identical code runs in both environments — there is no separate dev proxy config to drift from production.

**Port:** Configurable via `PORT` env var; defaults to `5000`.

---

## AI System

All LLM logic is isolated in `server/aiHandler.ts`. The API key (`ANTHROPIC_API_KEY`) is read from `process.env` and never passed to the client.

### Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/chat` | POST | Conversational assistant. Maintains up to 10 messages of context per request. |
| `/api/insights` | POST | Generates 3 structured business insights from a dashboard context payload. Returns JSON. |
| `/api/summary` | POST | Produces a markdown executive summary from a report data payload. |
| `/api/ai-status` | GET | Returns `{ ok, provider, model, configured }` — reports availability without exposing credentials. |

### Security controls

| Control | Value | Purpose |
|---|---|---|
| Body size cap | 64 KB | Prevents oversized prompt injection payloads |
| Token clamp | 64–2048 tokens | Bounds output cost regardless of client-supplied `maxTokens` |
| Message char limit | 8,000 characters | Truncates single messages before sending to the model |
| Error sanitisation | Custom `HttpError` class | Returns opaque error messages; internal failures never leak stack traces or API responses |

**Model:** `claude-sonnet-4-6` (confirmed working against the Anthropic API at time of writing).

---

## Database

### Production: Supabase (PostgreSQL)

The Supabase client in `src/lib/supabase.ts` carries a full TypeScript type definition for the database schema. This gives compile-time safety: if a query references a column that doesn't exist in the type definition, TypeScript fails the build.

**Schema — 8 tables:**

| Table | Purpose |
|---|---|
| `profiles` | One row per user; extends Supabase Auth with name, company, role |
| `clients` | Agency-owned client records |
| `analytics_data` | Time-series metric rows linked to a client |
| `subscriptions` | Stripe subscription state per user |
| `payment_methods` | Stripe payment method metadata |
| `invoices` | Stripe invoice records |
| `usage_records` | Per-metric usage for metered billing |
| `plan_limits` | Static lookup: per-plan feature limit values |

Row-level security is enabled on all tables. Users can only read and write their own rows. A runnable SQL migration is at `supabase/migrations/20240101000000_initial_schema.sql`.

### Demo mode: in-memory store

`src/lib/memoryDatabase.ts` provides the same data shapes using plain `let` variables. It pre-seeds realistic demo data (clients, analytics, subscriptions, billing history) so the app runs fully without any external service. Data resets on page reload — this is intentional for a demo environment.

The data layer is selected at runtime: if Supabase credentials are absent or the demo flag is set, all reads and writes go to the in-memory store.

---

## Authentication

**Demo/dev:** `MemoryAuthContext` stores the current user in module-level state. `signIn` checks credentials against the seeded demo users; `signUp` creates a new in-memory record. No network calls.

**Production path:** The Supabase client (`src/lib/supabase.ts`) is initialised with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Swapping the auth provider is a context-level change — the rest of the app consumes `useAuth()` and does not care which backing store is active.

Protected routes use a `ProtectedRoute` wrapper component. Unauthenticated access redirects to `/login`; in-progress navigation is held at a loading spinner until the auth state resolves.

---

## Billing / Stripe

**Client:** `@stripe/stripe-js` initialised with `VITE_STRIPE_PUBLISHABLE_KEY`.

**Plans:** Four tiers defined in `src/lib/stripe.ts`:

| Plan | Monthly price | Key limits |
|---|---|---|
| Starter | $29 | 5 clients, 3 dashboards, no AI insights |
| Pro | $149 | 25 clients, 15 dashboards, AI insights, 5 team members |
| Enterprise | $499 | Unlimited clients/dashboards, full AI, custom domain |
| Agency Plus | $999 | Everything in Enterprise + multi-tenant white-label |

**Plan enforcement:** `SubscriptionContext` loads the active plan on login and makes limits available application-wide. Feature gates call `isFeatureAvailable()` or `canAddFeature()` before rendering gated UI.

> **Current status:** The Stripe price IDs in `src/lib/stripe.ts` are placeholders (e.g. `price_pro_monthly`). The UI, plan definitions, and subscription context are fully implemented. Live checkout requires replacing placeholders with real Stripe Price IDs from your dashboard and wiring a server-side `/create-checkout-session` endpoint.

---

## White-Label / Agency Features

`src/pages/WhiteLabelSettings.tsx` provides a brand customisation layer:
- Custom logo upload
- Primary colour selection
- Custom domain configuration
- Agency name and report branding

Access is gated behind the Enterprise and Agency Plus plans via `SubscriptionContext`. The Agency Plus tier is specifically designed for resellers who deliver the platform under their own brand to end clients.

---

## Data Flow

### User request to AI response

```
1. Browser submits message to /api/chat
2. Express receives request
3. aiHandler validates body size (≤ 64 KB), rejects with 413 if exceeded
4. Message is trimmed to 8,000 characters
5. Conversation history (last 10 messages) is assembled into the prompt
6. Anthropic SDK calls claude-sonnet-4-6 with max_tokens clamped to ≤ 2048
7. Response is returned as { reply, model } — no internal details exposed
8. Browser renders the reply in the chat interface
```

### Auth → subscription → feature gate

```
1. User signs in via MemoryAuthContext (or Supabase Auth in production)
2. SubscriptionContext useEffect fires on user change
3. getCurrentSubscription(userId) and getSubscriptionLimits(userId) are called
4. Plan name and limit map are stored in context state
5. Any component calls isFeatureAvailable('ai_insights') — returns boolean
6. Feature is rendered or replaced with an upgrade prompt
```

### Page load (production)

```
1. Browser fetches index.html from Express static handler
2. React SPA boots, AuthContext checks for existing session
3. If authenticated, SubscriptionContext loads plan limits
4. Route component is lazy-loaded on first navigation
5. Page renders; analytics data is fetched from Supabase (or memory fallback)
6. /api/insights is called to generate AI insight cards for the dashboard
```

---

## Demo vs Production Mode

| Capability | Demo mode | Production mode |
|---|---|---|
| Auth | In-memory, session-scoped | Supabase Auth |
| Database | In-memory, pre-seeded | Supabase PostgreSQL with RLS |
| AI features | Live (requires `ANTHROPIC_API_KEY`) | Live |
| Payments | UI and plan gating work; checkout non-functional | Requires real Stripe Price IDs + checkout endpoint |
| Data persistence | Resets on reload | Persisted in PostgreSQL |

The app starts in demo mode with no environment variables set. Each capability activates independently when its corresponding credentials are provided.
