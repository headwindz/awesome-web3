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

| To contribute | Follow |
| --- | --- |
| Timeline event | [Adding a new event](#adding-a-new-event) |
| Learn lesson | [Adding or editing a Learn lesson](#editing-a-learn-lesson) |
| Dictionary term | [Adding a new dictionary term](#adding-a-new-dictionary-term) |

### English and Simplified Chinese

English uses unprefixed routes. Simplified Chinese uses the same paths under `/zh`. Both render through the shared `app/[language]/` pages. Next.js rewrites the unprefixed English URLs internally to the `en` segment. Set `NEXT_PUBLIC_SITE_URL` to the public origin when hosting outside Vercel so canonical and alternate links use absolute URLs.

Keep the English and Simplified Chinese versions in sync before releasing content. Resource descriptions and timeline overview copy use locale-keyed fields attached to the shared content record.

UI copy lives in [`i18n/`](i18n), grouped by feature. Add the same message key to both locales. Components select the feature catalog with their route's locale, and message functions format dynamic values such as quiz scores and search result counts.

### Editing a Learn lesson

1. Create `data/learn/lessons/<lesson-id>/en.md` and `zh.md` in the same folder. Use [why-web3/en.md](data/learn/lessons/why-web3/en.md) and [why-web3/zh.md](data/learn/lessons/why-web3/zh.md) as templates for a standard lesson. Put the localized title and objectives in frontmatter.
2. Add a record to [lesson-order.ts](data/learn/lesson-order.ts) in teaching order. Set `id` to the folder name and supply `chapter`, `resources`, `demo`, and `correct`. The `correct` array holds one zero-based answer index per quiz question. Keep existing IDs, question order, and answer positions stable so lesson links and saved answers keep working in both languages.
3. Reuse source IDs from [sources.ts](data/learn/sources.ts) where possible. For each new source, define the shared URL and format there, then add bilingual titles and descriptions in [learn-sources.ts](i18n/learn-sources.ts). If you add a chapter, update its registration in [chapters.ts](data/learn/chapters.ts) and translate its title and description in [learn.ts](i18n/learn.ts).
4. Run `pnpm test:learn`. Open the lesson from the course outline on `/learn` and `/zh/learn` and check the demo, quiz, and source links in both languages.

Write the lead and lesson paragraphs in the body with level-two headings, and keep the two closing headings as written in each language.

- In the `learn-demo` fence, write a level-three title, a note, and a four-item label list. Give each step a level-three heading in the form `Label | Title`, a body paragraph, a status paragraph, and four list values in label order.
- In the `learn-quiz` fence, start each question with a level-three heading. List the translated answer choices as Markdown bullets in the order defined by the shared answer key. Follow the list with an explanation.
- The [wallet walkthrough](data/learn/lessons/wallet-lesson/en.md) uses eight level-two section headings in link order. Each section has a lead and one `<!-- experiment -->` marker. The `wallet-experiments` fence contains translated experiment labels and descriptions. Shared icons, site addresses, and asset symbols are in `shared-experiments.json`. The final quiz uses `learn-quiz`.

Reusable lesson UI lives in `components/learn/`. For shared demo and wallet UI text, call `t()` with a stable message ID and define both languages under that ID in `i18n/learn-text.ts`. Wallet simulation, demonstration calculations, and progress storage live in `lib/learn/`.

### Adding a new event

1. Create `data/events/YYYY/MM/<event-slug>/en.mdx` and `zh.mdx` in the same folder. Use the event's year, two-digit month, and a unique lowercase, hyphen-separated slug. The Timeline discovers events from these folders.
2. Follow the [Bitcoin whitepaper recap](data/events/2008/10/bitcoin-white-paper/en.mdx) for the MDX format. Set a localized `title` and use matching `date` and `tags` values in both files. The folder determines where the event appears on the Timeline. Cite primary sources in both recaps and preserve their URLs when translating link labels. Mark scheduled events as scheduled.
3. To feature the event as a milestone, add its folder slug and both labels to the appropriate era in the [homepage reading guide](components/timeline/reading-guide.ts). The build checks that each featured milestone has both recaps.
4. Run `pnpm build` and verify that the event appears in the expected month on `/` and `/zh`.

### Adding a new dictionary term

1. Check for an existing term or alias. Choose a topic and a unique slug using the [dictionary authoring guide](docs/dictionary-authoring.md).
2. Create `data/dictionary/<topic>/<slug>/en.md` and `zh.md` in the same folder. Match the frontmatter `topic` to the folder and keep the slug stable for both public URLs. Translate the term, definition, and article while preserving shared aliases and the section headings specified by the guide.
3. Run `pnpm build` and check `/dictionary/<slug>` and `/zh/dictionary/<slug>`. Confirm the term appears in its topic and can be found by its name or any aliases.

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
