create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text,
  stripe_customer_id text,
  stripe_subscription_id text not null unique,
  plan text check (plan in ('monthly', 'yearly')),
  status text not null,
  trial_end timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists subscriptions_email_idx on public.subscriptions (lower(email));
create index if not exists subscriptions_status_idx on public.subscriptions (status);

alter table public.subscriptions enable row level security;

-- Subscription records are written only by trusted server-side code using the
-- Supabase service role key. No client-facing policies are intentionally added.
