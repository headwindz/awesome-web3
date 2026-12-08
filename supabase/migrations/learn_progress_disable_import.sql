-- Keep the existing RPC signature so active clients can still save progress.
create or replace function public.save_learn_progress(
  account_id uuid,
  quiz_patch jsonb,
  bookmark text,
  importing boolean
) returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if importing then
    raise exception 'Browser progress import is disabled';
  end if;

  insert into public.learn_progress as saved (user_id, quizzes, last_lesson)
  values (account_id, quiz_patch, bookmark)
  on conflict (user_id) do update set
    quizzes = saved.quizzes || excluded.quizzes,
    last_lesson = coalesce(excluded.last_lesson, saved.last_lesson);
end;
$$;
