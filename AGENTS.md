# Repository guidance

## Tech stack

The site uses Next.js App Router, React, TypeScript, Tailwind CSS, and Radix UI primitives. Timeline recaps use MDX, and Learn lessons and Dictionary entries use Markdown.

## Main architecture

English uses unprefixed URLs and Simplified Chinese uses `/zh`.

```text
.
├── app/
│   ├── [language]/     Shared route entry points and layout
│   ├── dictionary/     Topic index and term page components
│   ├── learn/          Learn animations
│   └── resources/      Resource catalog and page components
├── components/
│   ├── learn/          Interactive lessons and quizzes
│   ├── timeline/       Timeline and homepage reading guide
│   └── ui/             Shared UI primitives
├── data/
│   ├── dictionary/     Bilingual term articles by topic
│   ├── events/         Bilingual event recaps by year and month
│   └── learn/          Lesson files, curriculum order, and sources
├── docs/               Content authoring guides
├── i18n/               Feature message catalogs
└── lib/
    ├── dictionary.ts   Dictionary content loader
    ├── events.ts       Timeline content loader
    └── learn/          Simulations, progress storage, and tests
```

## Frontend styling

Use Tailwind CSS utilities for frontend styling. Keep reusable styling with its React component. Use standalone CSS only for animation keyframes and SVG behavior that cannot be expressed clearly with utilities.

## Content authoring

- **Timeline events.** For new or edited event recaps and homepage milestones, follow [Timeline event authoring](docs/event-authoring.md). Keep `en.mdx` and `zh.mdx` together under the event slug.
- **Learn lessons.** For new or edited lessons, follow [Learn lesson authoring](docs/learn-authoring.md). Run `pnpm test:learn` after changes to Learn content or logic.
- **Dictionary terms.** For new or edited terms, follow the [dictionary authoring guide](docs/dictionary-authoring.md). Keep `en.md` and `zh.md` in `data/dictionary/<topic>/<slug>/`. The folder name sets the public slug in both languages.

## Learn progress

For progress persistence changes, use the async [CourseProgressStore](lib/learn/progress-store.ts) interface and preserve existing browser saves.
