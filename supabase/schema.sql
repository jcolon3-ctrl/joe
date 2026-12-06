-- Run once in Supabase: SQL Editor > New query.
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
  verified_gift boolean not null default false  -- set true by admin after confirming a real gift
);
-- Lock the table: only the server (service role key) can read/write. No public access.
alter table public.pledges enable row level security;
