# How Learn stores progress

When you’re signed in, **Next lesson** marks the current lesson complete, saves any quiz answers and their checked state, and bookmarks the next lesson. The final lesson saves progress when you choose **Review your learning path**. **Continue** opens your saved bookmark on any device where you sign in to the same Awesome Web3 account. English and Simplified Chinese share the same lesson IDs and progress.

You can read lessons and take quizzes while logged out. Guest quiz answers stay in memory while Learn is open and reset when you refresh, leave Learn, or sign in. Checking answers and browsing lessons do not write progress. Any browser saves from older versions are ignored.

## How the app reads and writes progress

[LearnExperience](../components/learn/learn-experience.tsx) connects the async [progress store](../lib/learn/progress-store.ts) when an account is signed in. The [progress hook](../components/learn/use-course-progress.ts) updates the page immediately and queues signed-in writes in order. If a save fails, Learn shows the change on the current page, but it may be missing after a refresh.

The [Supabase store](../lib/learn/cloud-progress-store.ts) reads one row per account from `public.learn_progress`. The `quizzes` column holds quiz state keyed by lesson ID, and `last_lesson` holds the bookmark. The `save_learn_progress` function updates the supplied quiz and bookmark together while preserving other entries. Row-level security limits access to rows owned by the signed-in user. See the [table setup](../supabase/migrations/learn_progress.sql) and the [migration that disables legacy imports](../supabase/migrations/learn_progress_disable_import.sql).

For an existing Supabase project, run `learn_progress_disable_import.sql` in the SQL Editor to disable imports through the old API. For a new project, run it after `learn_progress.sql`.
