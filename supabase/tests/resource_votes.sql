-- Run in a disposable database after resource_votes.sql.
begin;
insert into auth.users(id) values
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002');

set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-0000-0000-000000000001';
select * from public.set_resource_vote('https://example.org', true);
select * from public.set_resource_vote('https://example.org', true);
set local request.jwt.claim.sub = '00000000-0000-0000-0000-000000000002';
do $$
begin
  assert (select total = 1 and not voted from public.get_resource_votes(array['https://example.org']));
  assert (select total = 2 and voted from public.set_resource_vote('https://example.org', true));
  assert (select total = 1 and not voted from public.set_resource_vote('https://example.org', false));
  assert not has_table_privilege(current_user, 'public.resource_votes', 'select');
end $$;

set local role anon;
set local request.jwt.claim.sub = '';
do $$
begin
  assert (select total = 1 and not voted from public.get_resource_votes(array['https://example.org']));
  assert not has_function_privilege(current_user, 'public.set_resource_vote(text,boolean)', 'execute');
end $$;
rollback;
