-- CV content mirrors packages/shared/src/schema. Zod stays the full validator;
-- the checks here only stop rows the site could not render.

-- coalesce: a CHECK passes on NULL, so a missing key must become ''.
create domain public.localized as jsonb check (
  value is null
  or (coalesce(value ->> 'en', '') <> '' and coalesce(value ->> 'vi', '') <> '')
);
create domain public.year_month as text check (value ~ '^\d{4}-(0[1-9]|1[0-2])$');
create domain public.kebab_id as text check (value ~ '^[a-z0-9-]+$');

-- Phone number and date of birth are deliberately absent (E00-S05).
create table public.profile (
  id public.kebab_id primary key default 'main' check (id = 'main'), -- single row
  full_name text not null,
  nickname text not null,
  headline public.localized not null,
  roles text[] not null check (cardinality(roles) > 0),
  location public.localized not null,
  email text not null,
  links jsonb not null,
  avatar text not null,
  about public.localized not null
);

create table public.education (
  id public.kebab_id primary key,
  position integer not null default 0,
  school public.localized not null,
  url text,
  degree public.localized not null,
  field public.localized not null,
  location public.localized not null,
  start public.year_month not null,
  "end" public.year_month, -- null means present
  check ("end" >= start)
);

create table public.experience (
  id public.kebab_id primary key,
  position integer not null default 0,
  company text not null,
  url text,
  role public.localized not null,
  type text not null check (type in ('internship', 'full-time', 'part-time', 'freelance')),
  location public.localized not null,
  start public.year_month not null,
  "end" public.year_month,
  summary public.localized not null,
  highlights jsonb not null default '[]' check (jsonb_typeof(highlights) = 'array'),
  tech text[] not null default '{}',
  check ("end" >= start)
);

create table public.projects (
  id public.kebab_id primary key,
  position integer not null default 0,
  name text not null,
  subtitle public.localized not null,
  summary public.localized not null,
  zone text not null check (zone in ('fullstack', 'mobile', 'ai')),
  kind text not null check (kind in ('personal', 'team')),
  team_size integer check (team_size > 0),
  role public.localized not null,
  start public.year_month not null,
  "end" public.year_month,
  highlights jsonb not null check (jsonb_typeof(highlights) = 'array'),
  results jsonb not null default '[]' check (jsonb_typeof(results) = 'array'),
  tech text[] not null check (cardinality(tech) > 0),
  links jsonb not null default '{}',
  images text[] not null default '{}',
  featured boolean not null default false,
  check ("end" >= start)
);

create table public.skills (
  id public.kebab_id primary key,
  position integer not null default 0,
  name text not null unique,
  category text not null check (
    category in (
      'language', 'frontend', 'backend', 'database', 'mobile',
      'ai', 'devops', 'integration', 'tools', 'soft'
    )
  ),
  level integer check (level between 1 and 5),
  projects text[] not null default '{}' -- project ids, checked by Zod
);

create table public.languages (
  id public.kebab_id primary key,
  position integer not null default 0,
  name public.localized not null,
  level public.localized not null,
  certificate text
);

create table public.certificates (
  id public.kebab_id primary key,
  position integer not null default 0,
  name text not null,
  issuer text not null,
  date public.year_month,
  url text,
  zone text not null check (zone in ('fullstack', 'mobile', 'ai', 'general'))
);

create table public.awards (
  id public.kebab_id primary key,
  position integer not null default 0,
  title public.localized not null,
  event text not null,
  category public.localized,
  organizer public.localized not null,
  date public.year_month not null,
  description public.localized not null,
  url text,
  image text
);

-- Written by the server only, so the anon key cannot bypass the rate limit.
create table public.messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  body text not null check (char_length(body) between 1 and 5000)
);

-- Anonymous by design: no IP and no user id.
create table public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 50),
  target text check (char_length(target) <= 100)
);

-- Privileges are explicit: Supabase's defaults for new tables differ between projects,
-- and RLS does not cover TRUNCATE.
do $$
declare
  t text;
  -- app_metadata can only be set by the server; users can edit user_metadata.
  is_admin constant text := $sql$(select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin'$sql$;
begin
  foreach t in array array[
    'profile', 'education', 'experience', 'projects',
    'skills', 'languages', 'certificates', 'awards'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to service_role', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin insert" on public.%I for insert to authenticated with check (%s)', t, is_admin);
    execute format('create policy "admin update" on public.%I for update to authenticated using (%s) with check (%s)', t, is_admin, is_admin);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using (%s)', t, is_admin);
  end loop;

  foreach t in array array['messages', 'events'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to service_role', t);
    execute format('create policy "admin read" on public.%I for select to authenticated using (%s)', t, is_admin);
  end loop;
end $$;
