# Dictionary authoring

1. For a new term, check `data/dictionary/` for the term and its aliases. Choose a topic ID from [`app/dictionary/topic.ts`](../app/dictionary/topic.ts) and a unique lowercase, hyphen-separated slug.
2. Create or edit `data/dictionary/<topic>/<slug>/en.md` using the [Markdown template](#markdown-template). Match the frontmatter topic to the folder. Keep the slug folder name stable because it sets the public URL.
3. Add the Simplified Chinese version in the same entry folder at `data/dictionary/<topic>/<slug>/zh.md`. Link to the matching language file in the target folder. For example, `../bitcoin-btc/zh.md` links to a Chinese entry in the same topic. Translate the term, definition, and article text. Keep the same slug, topic, aliases, link targets, and structural headings `How it works` and `Further reading`. The Dictionary shows the English name alongside the Chinese name and includes both in search.
4. Run `pnpm build`, fix validation errors, and check both `/dictionary/<slug>` and `/zh/dictionary/<slug>`. Confirm the term appears in its topic and can be found by its name or any aliases.

## Markdown template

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
