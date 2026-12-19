# Awesome Web3

Explore blockchain history, learn how Web3 works, look up unfamiliar terms, and find resources for further study.

| Section                    | What you can do                                                                                                                                                                               |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Timeline (`/`)             | Browse Web3 history by year and follow sources for individual events.                                                                                                                         |
| Learn (`/learn`)           | Work through a beginner course with interactive demonstrations, knowledge checks, and optional references. Sign in to save progress and resume across devices. |
| Dictionary (`/dictionary`) | Browse by topic or search by term, alias, or definition. Each term has a shareable page at `/dictionary/<slug>`.                                                                              |
| Resources (`/resources`)   | Filter curated courses, documentation, tools, and other learning materials by category.                                                                                                       |

## Local development

Install pnpm and Node.js 22.18 or later. This Node.js version also supports the Learn test script.

```bash
git clone https://github.com/headwindz/awesome-web3.git
cd awesome-web3
pnpm install
pnpm dev
```

Open [the local site](http://localhost:3000).

The site uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and Radix UI primitives. Timeline articles use MDX, and dictionary entries use Markdown.

## Resource voting

Configure [Supabase sign-in](docs/supabase-auth.md) and run [resource_votes.sql](supabase/migrations/resource_votes.sql) once in the Supabase SQL editor. Without Supabase configuration, the site hides voting controls.

Anyone can see totals. Signed-in users can upvote each URL once and click again to undo. Categories and languages share votes for identical URLs. Changing a resource URL starts a new count.

## Contributing

Run `pnpm build` to verify the production build and `pnpm test:learn` after changing Learn content or logic.

### English and Simplified Chinese

English uses unprefixed routes. Simplified Chinese uses the same paths under `/zh`. Both render through the shared `app/[language]/` pages. Next.js rewrites the unprefixed English URLs internally to the `en` segment. Set `NEXT_PUBLIC_SITE_URL` to the public origin when hosting outside Vercel so canonical and alternate links use absolute URLs.

Keep the language versions in sync before releasing content. Store event recaps as `en.mdx` and `zh.mdx` in the same event slug folder. For a Dictionary entry, use `en.md` and `zh.md` in the same slug folder, such as `data/dictionary/blockchain-basics/bitcoin-btc/`. Keep English dictionary terms and acronyms searchable. Resource descriptions and timeline overview copy use locale-keyed fields attached to the shared content record.

UI copy lives in [`i18n/`](i18n), grouped by feature. Add the same message key to both locales. Components select the feature catalog with their route's locale, and message functions format dynamic values such as quiz scores and search result counts.

### Editing a Learn lesson

Edit `en.md` and `zh.md` together in [data/learn/lessons](data/learn/lessons). Each lesson has its own folder named after its public ID. Add new lesson IDs to `data/learn/lesson-order.ts` in teaching order. Keep existing IDs, question order, and answer positions stable so lesson links and saved answers work in both languages. Chapter keys and their order are in `data/learn/chapters.ts`. Translate chapter titles and descriptions under the same keys in `i18n/learn.ts`.

For a standard lesson, follow [why-web3/en.md](data/learn/lessons/why-web3/en.md). Keep the localized title and objectives in frontmatter. Set the chapter, source IDs, demo configuration, and zero-based correct-answer positions once in `data/learn/lesson-order.ts`. Define shared source URLs and format keys in `data/learn/sources.ts`. Add titles and descriptions under the same source IDs in both locales in `i18n/learn-sources.ts`. Write the lead and lesson paragraphs in the body with level-two headings, and keep the two closing headings as written in each language.

- In the `learn-demo` fence, write a level-three title, a note, and a four-item label list. Give each step a level-three heading in the form `Label | Title`, a body paragraph, a status paragraph, and four list values in label order.
- In the `learn-quiz` fence, start each question with a level-three heading. List the translated answer choices as Markdown bullets in the order defined by the shared answer key. Follow the list with an explanation.
- The [wallet walkthrough](data/learn/lessons/wallet-lesson/en.md) uses eight level-two section headings in link order. Each section has a lead and one `<!-- experiment -->` marker. The `wallet-experiments` fence contains translated experiment labels and descriptions. Shared icons, site addresses, and asset symbols are in `shared-experiments.json`. The final quiz uses `learn-quiz`.

Reusable lesson UI lives in `components/learn/`. For shared demo and wallet UI text, call `t()` with a stable message ID and define both languages under that ID in `i18n/learn-text.ts`. Wallet simulation, demonstration calculations, and progress storage live in `lib/learn/`. See [how Learn stores progress](docs/learn-progress.md) for details on account storage and cross-device sync.

### Adding a new event

Create the English recap at `data/events/YYYY/MM/event-slug/en.mdx`. Follow an existing event’s frontmatter and include links to primary sources.

Before adding an event to the [homepage reading guide](components/timeline/reading-guide.ts), add its Simplified Chinese recap at `data/events/YYYY/MM/event-slug/zh.mdx` and supply both milestone labels. Choose a shared topic and a reading level in the guide. Use `landmark` for the core historical narrative, `cultural` for community stories and `major` for the remaining milestones. Keep entries chronological within each era. Preserve the English recap’s structure and source URLs while translating headings and link labels. The Chinese homepage build checks that every listed milestone has both recaps.

### Adding a new dictionary term

Follow the [dictionary authoring guide](docs/dictionary-authoring.md) to choose a topic and slug, then use this Markdown format.

Keep the frontmatter definition short for the index. Add one or more explanation paragraphs before the first heading and use optional level-two headings for detail. Separate paragraphs, headings, and lists with blank lines. From `en.md`, link to `../entry-slug/en.md` in the same topic or `../../other-topic/entry-slug/en.md` across topics. From `zh.md`, use the matching `zh.md` target. Use optional `aliases` for alternate search terms. The optional **How it works** section uses a numbered list with bold step labels. **Further reading** requires at least two HTTP(S) links.

```markdown
---
term: 'New Term'
topic: 'blockchain-basics'
definition: 'Definition of the new term.'
aliases: ['Alternate name']
---

Explain how the term applies to a [blockchain](../blockchain/en.md).

## How it works

1. **First step**: Describe what happens.
2. **Second step**: Explain the result.

## Further reading

- [Primary reference](https://example.com/specification)
- [Further explanation](https://example.com/guide)
```

### Adding a new resource

Add an entry to `RESOURCES` with a title, descriptions for both locales, a URL, and a resource category from the `Category` enum. See [app/resources/constants.tsx](app/resources/constants.tsx).

## License

This project is available under the MIT License.
