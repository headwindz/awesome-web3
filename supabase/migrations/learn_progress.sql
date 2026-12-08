create table public.learn_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  quizzes jsonb not null default '{}'::jsonb check (jsonb_typeof(quizzes) = 'object'),
  last_lesson text
);

alter table public.learn_progress enable row level security;

revoke all on public.learn_progress from public, anon, authenticated;
grant select, insert, update on public.learn_progress to authenticated;

create policy "Learners manage their own progress"
  on public.learn_progress for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Each save changes only the supplied lesson or bookmark. Imports preserve
-- existing cloud progress unless a browser quiz adds a completion.
create function public.save_learn_progress(
  account_id uuid,
  quiz_patch jsonb,
  bookmark text,
  importing boolean
) returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.learn_progress as saved (user_id, quizzes, last_lesson)
  values (account_id, quiz_patch, bookmark)
  on conflict (user_id) do update set
    quizzes = saved.quizzes || case when importing then (
      select coalesce(jsonb_object_agg(patch.key, patch.value), '{}'::jsonb)
      from jsonb_each(excluded.quizzes) as patch
      where not (saved.quizzes ? patch.key)
         or (patch.value -> 'completed' = 'true'::jsonb
             and saved.quizzes -> patch.key -> 'completed' is distinct from 'true'::jsonb)
    ) else excluded.quizzes end,
    last_lesson = case when importing
      then coalesce(saved.last_lesson, excluded.last_lesson)
      else coalesce(excluded.last_lesson, saved.last_lesson)
    end;
$$;

revoke execute on function public.save_learn_progress(uuid, jsonb, text, boolean)
  from public, anon;
grant execute on function public.save_learn_progress(uuid, jsonb, text, boolean)
  to authenticated;
