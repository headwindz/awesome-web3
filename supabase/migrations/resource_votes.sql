-- Voter identities stay private. Only the two functions below expose vote data.
create table public.resource_votes (
  resource_url text not null check (resource_url ~ '^https?://[^[:space:]]+$' and octet_length(resource_url) <= 1024),
  user_id uuid not null references auth.users(id) on delete cascade,
  primary key (resource_url, user_id)
);
create index resource_votes_user_id on public.resource_votes (user_id);
alter table public.resource_votes enable row level security;
revoke all on public.resource_votes from public, anon, authenticated;

create function public.get_resource_votes(urls text[])
returns table (resource_url text, total bigint, voted boolean)
language sql stable security definer set search_path = ''
as $$
  select v.resource_url, count(*), coalesce(bool_or(v.user_id = auth.uid()), false)
  from public.resource_votes v
  where v.resource_url = any(urls)
  group by v.resource_url;
$$;
revoke all on function public.get_resource_votes(text[]) from public;
grant execute on function public.get_resource_votes(text[]) to anon, authenticated;

create function public.set_resource_vote(url text, upvoted boolean)
returns table (resource_url text, total bigint, voted boolean)
language plpgsql security definer set search_path = ''
as $$
declare
  voter uuid := auth.uid();
begin
  if voter is null then raise exception 'Sign in required'; end if;
  if upvoted then
    insert into public.resource_votes values (url, voter) on conflict do nothing;
  else
    delete from public.resource_votes v where v.resource_url = url and v.user_id = voter;
  end if;
  return query
    select url, count(*), coalesce(bool_or(v.user_id = voter), false)
    from public.resource_votes v where v.resource_url = url;
end;
$$;
revoke all on function public.set_resource_vote(text, boolean) from public, anon;
grant execute on function public.set_resource_vote(text, boolean) to authenticated;
