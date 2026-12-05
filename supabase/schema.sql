-- Sentinel Roadmap v8: Supabase PostgreSQL Schema & Row-Level Security
-- Run this script once in the Supabase Dashboard -> SQL Editor.
-- Also turn OFF "Confirm email" under Authentication -> Providers -> Email
-- so username + password accounts sign in immediately without email verification.

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  username_lower text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.roadmap_states (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null,
  schema_version integer not null default 3,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Automatically keep updated_at current on every upsert/update
create or replace function public.set_roadmap_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_roadmap_updated_at();

drop trigger if exists trg_roadmap_states_updated_at on public.roadmap_states;
create trigger trg_roadmap_states_updated_at
  before update on public.roadmap_states
  for each row
  execute function public.set_roadmap_updated_at();

-- Strict Row-Level Security: each authenticated user can only access their own rows
alter table public.profiles enable row level security;
alter table public.roadmap_states enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can read own roadmap state" on public.roadmap_states;
create policy "Users can read own roadmap state"
  on public.roadmap_states
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own roadmap state" on public.roadmap_states;
create policy "Users can insert own roadmap state"
  on public.roadmap_states
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own roadmap state" on public.roadmap_states;
create policy "Users can update own roadmap state"
  on public.roadmap_states
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own roadmap state" on public.roadmap_states;
create policy "Users can delete own roadmap state"
  on public.roadmap_states
  for delete
  to authenticated
  using (auth.uid() = user_id);
