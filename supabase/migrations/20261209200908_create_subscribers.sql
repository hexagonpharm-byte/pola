-- Applied to project ozkgbtpuejtwgeearjby ("pola hexagonpharm") on 2026-12-09.
create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text not null default 'website',
  created_at timestamptz not null default now(),
  constraint subscribers_email_format check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  constraint subscribers_source_len check (char_length(source) <= 40)
);

comment on table public.subscribers is 'Newsletter signups from the Hexagon Pharm website. Write-only for visitors.';

-- one row per address, case-insensitive
create unique index subscribers_email_key on public.subscribers (lower(email));

alter table public.subscribers enable row level security;

-- Visitors may only add an address. No select/update/delete for them: the list is read in the dashboard.
revoke all on public.subscribers from anon, authenticated;
grant insert (email, source) on public.subscribers to anon, authenticated;

create policy "Anyone can subscribe"
  on public.subscribers for insert
  to anon, authenticated
  with check (true);
