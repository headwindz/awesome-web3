# Awesome Web3

Explore blockchain history, learn how Web3 works, look up unfamiliar terms, and find resources for further study.

| Section | What you can do |
| --- | --- |
| Timeline (`/`) | Browse Web3 history by year and follow sources for individual events. |
| Learn (`/learn`) | Work through a beginner course with interactive demonstrations, knowledge checks, and optional references. Progress is saved in your browser. |
| Dictionary (`/dictionary`) | Browse by topic or search by term, alias, or definition. Each term has a shareable page at `/dictionary/<slug>`. |
| Resources (`/resources`) | Filter curated courses, documentation, tools, and other learning materials by category. |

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

## Contributing

Run `pnpm build` to verify the production build and `pnpm test:learn` after changing Learn content or logic.

### English and Simplified Chinese

English uses unprefixed routes. Simplified Chinese uses the same paths under `/zh`. Both render through the shared `app/[language]/` pages. Next.js rewrites the unprefixed English URLs internally to the `en` segment. Set `NEXT_PUBLIC_SITE_URL` to the public origin when hosting outside Vercel so canonical and alternate links use absolute URLs.

Keep the language versions in sync before releasing content. Store event recaps as `en.mdx` and `zh.mdx` in the same event slug folder. For a Dictionary entry, use `en.md` and `zh.md` in the same slug folder, such as `data/dictionary/blockchain-basics/bitcoin-btc/`. Keep English dictionary terms and acronyms searchable. Resource descriptions and timeline overview copy use locale-keyed fields attached to the shared content record.

UI copy lives in [`i18n/`](i18n), grouped by feature. Add the same message key to both locales. Components select the feature catalog with their route's locale, and message functions format dynamic values such as quiz scores and search result counts.

### Editing a Learn lesson

Edit the chapter module in [data/learn/lessons](data/learn/lessons). Add new lesson IDs to `data/learn/curriculum.ts` in teaching order and keep existing IDs stable for `#lesson/<id>` links. Define references in `data/learn/sources.ts`. The original wallet lesson uses `data/learn/sections.json`, `data/learn/wallet.json`, and `data/learn/flows.ts`.

Preserve lesson IDs, question order, and answer positions across translations so saved progress works in either language.

Reusable lesson UI lives in `components/learn/`. Wallet simulation, demonstration calculations, and progress storage live in `lib/learn/`.

### Adding a new event

Create the English recap at `data/events/YYYY/MM/event-slug/en.mdx`. Follow an existing event’s frontmatter and include links to primary sources.

Before adding an event to the [homepage reading guide](components/timeline/reading-guide.ts), add its Simplified Chinese recap at `data/events/YYYY/MM/event-slug/zh.mdx` and supply both milestone labels. Preserve the English recap’s structure and source URLs while translating headings and link labels. The Chinese homepage build checks that every listed milestone has both recaps.

### Adding a new dictionary term

Follow the [dictionary authoring guide](docs/dictionary-authoring.md) to choose a topic and slug, then use this Markdown format.

Keep the frontmatter definition short for the index. Add one or more explanation paragraphs before the first heading and use optional level-two headings for detail. Separate paragraphs, headings, and lists with blank lines. From `en.md`, link to `../entry-slug/en.md` in the same topic or `../../other-topic/entry-slug/en.md` across topics. From `zh.md`, use the matching `zh.md` target. Use optional `aliases` for alternate search terms. The optional **How it works** section uses a numbered list with bold step labels. **Further reading** requires at least two HTTP(S) links.

```markdown
---
term: "New Term"
topic: "blockchain-basics"
definition: "Definition of the new term."
aliases: ["Alternate name"]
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
