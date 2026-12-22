-- Birthday Wishes — storage for short personalized links (/b/<slug>)
--
-- Run this once in any Supabase project (SQL Editor), then set:
--   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
--   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon/publishable key>
-- on the deployment (see README → "Enabling /b/<name> links").
--
-- Each row is one personalized surprise: the full BirthdayConfig JSON
-- keyed by the recipient-name slug. The anon key may only read a row by
-- slug and insert new rows — it cannot update or delete surprises.

create table public.birthday_surprises (
  slug text primary key
    constraint birthday_surprises_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 1 and 48),
  config jsonb not null
    constraint birthday_surprises_config_size
    check (pg_column_size(config) < 20000),
  created_at timestamptz not null default now()
);

alter table public.birthday_surprises enable row level security;

create policy "birthday_surprises public read"
  on public.birthday_surprises for select
  to anon, authenticated
  using (true);

create policy "birthday_surprises public insert"
  on public.birthday_surprises for insert
  to anon, authenticated
  with check (true);

comment on table public.birthday_surprises is
  'Birthday Wishes: personalized surprise configs keyed by recipient slug (/b/<slug>).';
