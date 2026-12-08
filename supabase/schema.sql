-- SiteScope Database Schema
-- Run this in your Supabase project: Dashboard → SQL Editor → New query → paste & run

-- ─── Profiles ────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  plan        text not null default 'free',
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Websites ─────────────────────────────────────────────────────────────────
create table if not exists public.websites (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references auth.users on delete cascade,
  name                 text not null,
  url                  text not null,
  status               text not null default 'pending'
                         check (status in ('online', 'down', 'warning', 'pending')),
  uptime               numeric not null default 100,
  response_ms          integer not null default 0,
  last_audit_score     integer,
  last_checked_at      timestamptz,
  monitoring_interval  integer not null default 15,
  alert_email          text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

alter table public.websites enable row level security;

create policy "Users can CRUD own websites"
  on public.websites for all using (auth.uid() = user_id);

-- ─── Audits ───────────────────────────────────────────────────────────────────
create table if not exists public.audits (
  id             uuid primary key default gen_random_uuid(),
  website_id     uuid not null references public.websites on delete cascade,
  user_id        uuid not null references auth.users on delete cascade,
  overall_score  integer not null,
  technical_seo  integer not null default 0,
  onpage_seo     integer not null default 0,
  performance    integer not null default 0,
  accessibility  integer not null default 0,
  security       integer not null default 0,
  issues         jsonb not null default '[]'::jsonb,
  created_at     timestamptz not null default now()
);

alter table public.audits enable row level security;

create policy "Users can CRUD own audits"
  on public.audits for all using (auth.uid() = user_id);

-- ─── Alerts ───────────────────────────────────────────────────────────────────
create table if not exists public.alerts (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users on delete cascade,
  website_id    uuid references public.websites on delete cascade,
  website_name  text,
  type          text not null
                  check (type in ('down', 'up', 'ssl_expiry', 'audit_complete')),
  message       text not null,
  read          boolean not null default false,
  created_at    timestamptz not null default now()
);

alter table public.alerts enable row level security;

create policy "Users can CRUD own alerts"
  on public.alerts for all using (auth.uid() = user_id);
