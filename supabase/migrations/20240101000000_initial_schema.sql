-- Flow Analytics — Initial Schema
-- Reconstructed from src/lib/supabase.ts type definitions.
-- Apply this to a fresh Supabase project to recreate the required tables.
--
-- Prerequisites:
--   * Supabase Auth must be enabled (auth.users is referenced by user_id FKs).
--   * Run this migration as the postgres role or a role with CREATE TABLE privileges.

-- ── profiles ──────────────────────────────────────────────────────────────────
-- One row per authenticated user. Created on first sign-in via a trigger or
-- application logic.
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  email       text not null,
  first_name  text,
  last_name   text,
  company     text,
  role        text not null default 'user',
  avatar_url  text
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ── clients ───────────────────────────────────────────────────────────────────
-- Clients managed by an agency (agency_id maps to a user/profile id).
create table if not exists public.clients (
  id              uuid primary key default gen_random_uuid(),
  agency_id       uuid not null references auth.users (id) on delete cascade,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  name            text not null,
  domain          text,
  industry        text,
  contact_email   text,
  contact_phone   text,
  status          text not null default 'active'
);

alter table public.clients enable row level security;

create policy "Agency users can manage their own clients"
  on public.clients for all
  using (auth.uid() = agency_id)
  with check (auth.uid() = agency_id);

-- ── analytics_data ────────────────────────────────────────────────────────────
-- Time-series metric records linked to a client.
create table if not exists public.analytics_data (
  id           uuid primary key default gen_random_uuid(),
  client_id    uuid not null references public.clients (id) on delete cascade,
  created_at   timestamptz not null default now(),
  metric_type  text not null,
  value        numeric not null,
  date         date not null,
  source       text,
  metadata     jsonb
);

alter table public.analytics_data enable row level security;

-- Access is granted through the clients table: only the owning agency can read.
create policy "Agency users can view analytics for their clients"
  on public.analytics_data for select
  using (
    exists (
      select 1 from public.clients
      where clients.id = analytics_data.client_id
        and clients.agency_id = auth.uid()
    )
  );

create policy "Agency users can insert analytics for their clients"
  on public.analytics_data for insert
  with check (
    exists (
      select 1 from public.clients
      where clients.id = analytics_data.client_id
        and clients.agency_id = auth.uid()
    )
  );

-- ── subscriptions ─────────────────────────────────────────────────────────────
-- Stripe subscription state per user.
create table if not exists public.subscriptions (
  id                      uuid primary key default gen_random_uuid(),
  user_id                 uuid not null references auth.users (id) on delete cascade,
  stripe_customer_id      text,
  stripe_subscription_id  text,
  stripe_price_id         text,
  plan_name               text not null,
  status                  text not null default 'active',
  current_period_start    timestamptz,
  current_period_end      timestamptz,
  cancel_at_period_end    boolean not null default false,
  trial_end               timestamptz,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

create policy "Users can view their own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);

-- ── payment_methods ───────────────────────────────────────────────────────────
-- Stripe payment method records per user.
create table if not exists public.payment_methods (
  id                       uuid primary key default gen_random_uuid(),
  user_id                  uuid not null references auth.users (id) on delete cascade,
  stripe_payment_method_id text,
  type                     text,
  card_brand               text,
  card_last4               text,
  is_default               boolean not null default false,
  created_at               timestamptz not null default now()
);

alter table public.payment_methods enable row level security;

create policy "Users can view their own payment methods"
  on public.payment_methods for select
  using (auth.uid() = user_id);

-- ── invoices ──────────────────────────────────────────────────────────────────
-- Stripe invoice records per user.
create table if not exists public.invoices (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null references auth.users (id) on delete cascade,
  stripe_invoice_id   text,
  subscription_id     uuid not null references public.subscriptions (id) on delete cascade,
  amount_paid         numeric,
  amount_due          numeric,
  currency            text not null default 'usd',
  status              text,
  invoice_pdf         text,
  period_start        timestamptz,
  period_end          timestamptz,
  created_at          timestamptz not null default now()
);

alter table public.invoices enable row level security;

create policy "Users can view their own invoices"
  on public.invoices for select
  using (auth.uid() = user_id);

-- ── usage_records ─────────────────────────────────────────────────────────────
-- Per-metric usage tracking for metered billing.
create table if not exists public.usage_records (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,
  subscription_id  uuid not null references public.subscriptions (id) on delete cascade,
  metric_name      text not null,
  quantity         numeric not null,
  timestamp        timestamptz not null default now(),
  period_start     timestamptz,
  period_end       timestamptz
);

alter table public.usage_records enable row level security;

create policy "Users can view their own usage records"
  on public.usage_records for select
  using (auth.uid() = user_id);

-- ── plan_limits ───────────────────────────────────────────────────────────────
-- Static lookup table: per-plan feature limit definitions.
-- Rows are not user-specific; readable by all authenticated users.
create table if not exists public.plan_limits (
  id            uuid primary key default gen_random_uuid(),
  plan_name     text not null,
  feature_name  text not null,
  limit_value   numeric,
  created_at    timestamptz not null default now(),
  unique (plan_name, feature_name)
);

alter table public.plan_limits enable row level security;

create policy "Authenticated users can read plan limits"
  on public.plan_limits for select
  to authenticated
  using (true);
