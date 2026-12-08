-- Syrian Cultural House (البيت الثقافي السوري)
-- Registrations table for both:
--   1. 'interested'       -> مهتم بالمبادرات
--   2. 'initiative_owner' -> صاحب مبادرة

create table if not exists public.registrations (
  id bigint generated always as identity primary key,
  reference_code text not null unique default ('SCH-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  registration_type text not null check (registration_type in ('interested', 'initiative_owner')),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 160),
  email text not null check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$' and char_length(email) <= 254),
  phone text not null check (char_length(trim(phone)) >= 6 and char_length(phone) <= 40),
  city_country text not null check (char_length(trim(city_country)) >= 2 and char_length(city_country) <= 120),

  -- Fields for 'interested' (مهتم بالمبادرات)
  interests text[] not null default '{}',
  participation_style text check (
    participation_style is null
    or participation_style in ('events', 'volunteering', 'training', 'partnership', 'general')
  ),

  -- Fields for 'initiative_owner' (صاحب مبادرة)
  initiative_name text check (initiative_name is null or char_length(initiative_name) <= 200),
  initiative_track text check (initiative_track is null or char_length(initiative_track) <= 120),
  initiative_stage text check (
    initiative_stage is null
    or initiative_stage in ('idea', 'in_development', 'active_scaling')
  ),
  initiative_summary text check (initiative_summary is null or char_length(initiative_summary) <= 2500),
  initiative_link text check (initiative_link is null or char_length(initiative_link) <= 500),

  -- General notes from submitter
  notes text check (notes is null or char_length(notes) <= 1500),

  -- Admin workflow fields (protected by RLS on insert)
  status text not null default 'new' check (status in ('new', 'under_review', 'contacted', 'accepted', 'archived')),
  admin_notes text check (admin_notes is null or char_length(admin_notes) <= 2000),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Enforce required fields for initiative owners at the database layer
  constraint registrations_initiative_fields_required check (
    registration_type <> 'initiative_owner'
    or (
      initiative_name is not null
      and char_length(trim(initiative_name)) >= 2
      and initiative_summary is not null
      and char_length(trim(initiative_summary)) >= 10
    )
  )
);

-- Indexes for admin dashboard filtering, sorting, and lookup
create index if not exists registrations_created_at_idx
  on public.registrations (created_at desc);

create index if not exists registrations_type_created_at_idx
  on public.registrations (registration_type, created_at desc);

create index if not exists registrations_status_created_at_idx
  on public.registrations (status, created_at desc);

-- Keep updated_at current automatically
create or replace function public.set_registrations_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_registrations_updated_at on public.registrations;
create trigger trg_registrations_updated_at
  before update on public.registrations
  for each row
  execute function public.set_registrations_updated_at();

-- Explicit Data API privileges (defense-in-depth alongside RLS)
grant usage on schema public to anon, authenticated;
revoke all on table public.registrations from anon, authenticated;
grant insert on table public.registrations to anon, authenticated;
grant select, update, delete on table public.registrations to authenticated;
grant usage, select on sequence public.registrations_id_seq to anon, authenticated;

-- Enable Row Level Security
alter table public.registrations enable row level security;

-- Public visitors (anon or signed-in) can ONLY insert new registrations
-- and cannot spoof status or admin_notes.
drop policy if exists "public_insert_registrations" on public.registrations;
create policy "public_insert_registrations"
  on public.registrations
  for insert
  to anon, authenticated
  with check (
    status = 'new'
    and admin_notes is null
  );

-- Only authenticated admins (verified via server-controlled app_metadata.role = 'admin')
-- can read, update, or delete registrations.
drop policy if exists "admins_select_registrations" on public.registrations;
create policy "admins_select_registrations"
  on public.registrations
  for select
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_update_registrations" on public.registrations;
create policy "admins_update_registrations"
  on public.registrations
  for update
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  )
  with check (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );

drop policy if exists "admins_delete_registrations" on public.registrations;
create policy "admins_delete_registrations"
  on public.registrations
  for delete
  to authenticated
  using (
    (select (auth.jwt() -> 'app_metadata' ->> 'role')) = 'admin'
  );
