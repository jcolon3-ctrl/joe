-- Run ONCE in Supabase: SQL Editor > New query > paste all of this > Run.
-- Safe to run again; it only creates what is missing.

create table if not exists public.pledges (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  trip text not null check (trip in ('brazil','spain')),
  frequency text not null check (frequency in ('once','weekly','biweekly','monthly')),
  amount numeric(10,2) not null check (amount >= 1 and amount <= 10000),
  start_date date not null,
  end_date date check (end_date is null or end_date <= '2027-04-15'),
  name text,
  email text,
  remind boolean not null default false,
  verified_gift boolean not null default false  -- tick in the admin page after confirming a real gift
);

create table if not exists public.prayer_points (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  trip text not null check (trip in ('brazil','spain','general')),
  text text not null check (char_length(text) between 1 and 500),
  archived boolean not null default false,
  prayed_count integer not null default 0
);

create table if not exists public.updates (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  date_label text,
  title text not null check (char_length(title) between 1 and 120),
  body text not null check (char_length(body) between 1 and 5000),
  photo_url text,
  published boolean not null default true
);

-- Lock every table: only the website's server (service role key) can read or write.
alter table public.pledges enable row level security;
alter table public.prayer_points enable row level security;
alter table public.updates enable row level security;

-- Counts one "I prayed" tap.
create or replace function public.increment_prayed(pid uuid) returns integer
language sql security definer set search_path = public as $$
  update public.prayer_points set prayed_count = prayed_count + 1
  where id = pid and not archived returning prayed_count;
$$;
revoke execute on function public.increment_prayed(uuid) from public, anon, authenticated;

-- Public photo storage for update photos (anyone can view; only the server can upload).
insert into storage.buckets (id, name, public) values ('photos', 'photos', true)
on conflict (id) do nothing;
