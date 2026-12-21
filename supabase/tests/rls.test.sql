begin;
create extension if not exists pgtap with schema extensions;
select no_plan();

create temp table content (t text) on commit drop;
insert into content values
  ('profile'), ('education'), ('experience'), ('projects'),
  ('skills'), ('languages'), ('certificates'), ('awards');
grant select on content to anon, authenticated;

-- Catches any future table, not only today's.
select is_empty(
  $$select relname from pg_class
    where relnamespace = 'public'::regnamespace and relkind in ('r', 'p') and not relrowsecurity$$,
  'every public table has RLS on'
);
select is_empty(
  $$select table_name, grantee, privilege_type from information_schema.role_table_grants
    where table_schema = 'public'
      and ((grantee = 'anon' and privilege_type <> 'SELECT')
        or (grantee = 'authenticated'
          and privilege_type not in ('SELECT', 'INSERT', 'UPDATE', 'DELETE')))$$,
  'no public role holds privileges RLS cannot filter'
);

-- One row per table.
do $$
declare l constant jsonb := '{"en": "x", "vi": "x"}';
begin
  -- The real seed may already hold the profile.
  insert into profile values ('main', 'x', 'x', l, '{x}', l, 'x@example.com', '{}', '/x', l)
    on conflict (id) do nothing;
  insert into education values ('x', 0, l, null, l, l, l, '2025-01', null);
  insert into experience (id, company, role, type, location, start, summary)
    values ('x', 'x', l, 'internship', l, '2025-01', l);
  insert into projects (id, name, subtitle, summary, zone, kind, role, start, highlights, tech)
    values ('x', 'x', l, l, 'ai', 'team', l, '2025-01', '[]', '{x}');
  insert into skills (id, name, category) values ('x', 'x', 'ai');
  insert into languages (id, name, level) values ('x', l, l);
  insert into certificates (id, name, issuer, zone) values ('x', 'x', 'x', 'ai');
  insert into awards (id, title, event, organizer, date, description)
    values ('x', l, 'x', l, '2025-01', l);
  insert into events (name) values ('x');
end $$;

select throws_ok(
  $$insert into languages (id, name, level) values ('y', '{"en": "x"}', '{"en": "x", "vi": "x"}')$$,
  '23514', null, 'a missing translation is rejected'
);
select throws_ok(
  $$update education set "end" = '2024-12'$$, '23514', null, 'end before start is rejected'
);

-- The server writes messages with the service role.
set local role service_role;
select lives_ok(
  $$insert into messages (name, email, body) values ('x', 'x@example.com', 'x')$$,
  'server can store a message'
);
reset role;

-- Visitor.
set local role anon;
select isnt_empty(format('select 1 from %I', t), 'anon reads ' || t) from content;
select throws_ok(format('insert into %I default values', t), '42501', null, 'anon cannot insert ' || t) from content;
select throws_ok(format('update %I set id = id', t), '42501', null, 'anon cannot update ' || t) from content;
select throws_ok(format('delete from %I', t), '42501', null, 'anon cannot delete ' || t) from content;
select throws_ok('select 1 from messages', '42501', null, 'anon cannot read messages');
select throws_ok('select 1 from events', '42501', null, 'anon cannot read events');
select throws_ok('insert into messages default values', '42501', null, 'anon cannot write messages');
select throws_ok('insert into events default values', '42501', null, 'anon cannot write events');
reset role;

-- Signed-in user who claims admin in the metadata users can edit.
set local role authenticated;
set local request.jwt.claims = '{"role": "authenticated", "app_metadata": {}, "user_metadata": {"role": "admin"}}';
select isnt_empty(format('select 1 from %I', t), 'user reads ' || t) from content;
select throws_ok(format('insert into %I default values', t), '42501', null, 'user cannot insert ' || t) from content;
select is_empty(format('update %I set id = id returning 1', t), 'user cannot update ' || t) from content;
select is_empty(format('delete from %I returning 1', t), 'user cannot delete ' || t) from content;
select is_empty('select 1 from messages', 'user cannot read messages');
select is_empty('select 1 from events', 'user cannot read events');
select throws_ok('insert into messages default values', '42501', null, 'user cannot write messages');
select throws_ok('insert into events default values', '42501', null, 'user cannot write events');

-- Admin.
set local request.jwt.claims = '{"role": "authenticated", "app_metadata": {"role": "admin"}}';
do $$
declare t text;
begin
  for t in select c.t from content c loop
    execute format('create temp table %I on commit drop as table public.%I', 'copy_' || t, t);
  end loop;
end $$;
select isnt_empty(format('update %I set id = id returning 1', t), 'admin updates ' || t) from content;
select isnt_empty(format('delete from %I returning 1', t), 'admin deletes ' || t) from content;
select lives_ok(format('insert into %I select * from %I', t, 'copy_' || t), 'admin inserts ' || t) from content;
select isnt_empty('select 1 from messages', 'admin reads messages');
select isnt_empty('select 1 from events', 'admin reads events');

select * from finish();
rollback;
