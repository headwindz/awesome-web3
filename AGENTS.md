# Repository guidance

## Frontend styling

Use Tailwind CSS utilities for frontend styling. Keep reusable styling with its React component. Use standalone CSS only for animation keyframes and SVG behavior that cannot be expressed clearly with utilities.

## Content authoring

- **Timeline events.** For new or edited event recaps and homepage milestones, follow [Adding a new event](README.md#adding-a-new-event). Keep `en.mdx` and `zh.mdx` together under the event slug.
- **Learn lessons.** For new or edited lessons, follow [Editing a Learn lesson](README.md#editing-a-learn-lesson). Run `pnpm test:learn` after changes to Learn content or logic.
- **Dictionary terms.** For new or edited terms, follow the [dictionary authoring guide](docs/dictionary-authoring.md). Keep `en.md` and `zh.md` in `data/dictionary/<topic>/<slug>/`. The folder name sets the public slug in both languages.

## Learn progress

For progress persistence changes, use the async [CourseProgressStore](lib/learn/progress-store.ts) interface and preserve existing browser saves.
