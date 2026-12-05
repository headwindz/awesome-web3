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
| Timeline event | [Adding a new event](docs/event-authoring.md) |
| Learn lesson | [Adding or editing a Learn lesson](docs/learn-authoring.md) |
| Dictionary term | [Adding a new dictionary term](docs/dictionary-authoring.md) |

### English and Simplified Chinese

English uses unprefixed routes. Simplified Chinese uses the same paths under `/zh`. Both render through the shared `app/[language]/` pages. Next.js rewrites the unprefixed English URLs internally to the `en` segment. Set `NEXT_PUBLIC_SITE_URL` to the public origin when hosting outside Vercel so canonical and alternate links use absolute URLs.

Keep the English and Simplified Chinese versions in sync before releasing content. Resource descriptions and timeline overview copy use locale-keyed fields attached to the shared content record.

UI copy lives in [`i18n/`](i18n), grouped by feature. Add the same message key to both locales. Components select the feature catalog with their route's locale, and message functions format dynamic values such as quiz scores and search result counts.

### Adding a new resource

Add an entry to `RESOURCES` with a title, descriptions for both locales, a URL, and a resource category from the `Category` enum. See [app/resources/constants.tsx](app/resources/constants.tsx).

## License

This project is available under the MIT License.
