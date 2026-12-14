# Repository guidance

## Frontend styling

Use Tailwind CSS utilities for frontend styling. Keep reusable styling with its React component. Use standalone CSS only for animation keyframes and SVG behavior that cannot be expressed clearly with utilities.

## Authentication

When changing sign-in or the site domain, follow the [Supabase authentication guide](docs/supabase-auth.md).

## Dictionary terms

For Dictionary changes, follow the [dictionary authoring guide](docs/dictionary-authoring.md). Keep both language files (`en.md` and `zh.md`) in `data/dictionary/<topic>/<slug>/`. The folder name sets the public slug in both languages.

## Learn

For lesson changes, follow the [Learn authoring instructions](README.md#editing-a-learn-lesson). For progress persistence changes, follow the [Learn progress guide](docs/learn-progress.md), use the async `CourseProgressStore` interface and preserve existing browser saves. See [lib/learn/progress-store.ts](lib/learn/progress-store.ts). Run `pnpm test:learn` after changes to Learn content or logic.
