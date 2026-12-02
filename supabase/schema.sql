-- Schema for Equipe Diego Nogueira - Kickboxing Fighting Team
-- Follows Supabase RLS & security best practices

create table if not exists public.trial_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 8 and 30),
  experience_level text not null check (experience_level in ('iniciante', 'intermediario', 'competidor')),
  preferred_shift text not null check (preferred_shift in ('manha', 'tarde', 'noite')),
  goal text check (goal is null or char_length(goal) <= 500),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.trial_leads enable row level security;

-- Allow public visitors (anon) to submit a trial class request
create policy "Allow anon insert trial_leads"
  on public.trial_leads
  for insert
  to anon
  with check (true);

-- Only authenticated staff/admin can read leads
create policy "Allow authenticated select trial_leads"
  on public.trial_leads
  for select
  to authenticated
  using (true);
