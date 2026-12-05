# Dictionary authoring

1. For a new term, check `data/dictionary/` for the term and its aliases. Choose a topic ID from [`app/dictionary/topic.ts`](../app/dictionary/topic.ts) and a unique lowercase, hyphen-separated slug.
2. Create or edit `data/dictionary/<topic>/<slug>/en.md` using the [README template](../README.md#adding-a-new-dictionary-term). Match the frontmatter topic to the folder. Keep the slug folder name stable because it sets the public URL.
3. Add the Simplified Chinese version in the same entry folder at `data/dictionary/<topic>/<slug>/zh.md`. Link to the matching language file in the target folder. For example, `../bitcoin-btc/zh.md` links to a Chinese entry in the same topic. Translate the term, definition, and article text. Keep the same slug, topic, aliases, link targets, and structural headings `How it works` and `Further reading`. The Dictionary shows the English name alongside the Chinese name and includes both in search.
4. Run `pnpm build`, fix validation errors, and check both `/dictionary/<slug>` and `/zh/dictionary/<slug>`.
