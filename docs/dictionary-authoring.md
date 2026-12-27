# Dictionary authoring

1. For a new term, check `data/dictionary/` for the term and its aliases. Choose a topic ID from [`app/dictionary/topic.ts`](../app/dictionary/topic.ts) and a unique lowercase, hyphen-separated slug.
2. Create or edit `data/dictionary/<topic>/<slug>/en.md` using the [README template](../README.md#adding-a-new-dictionary-term). Match the frontmatter topic to the folder. Keep the slug folder name stable because it sets the public URL.
3. Add the Simplified Chinese version in the same entry folder at `data/dictionary/<topic>/<slug>/zh.md`. Link to the matching language file in the target folder. For example, `../bitcoin-btc/zh.md` links to a Chinese entry in the same topic. Translate the term, definition, and article text. Keep the same slug, topic, aliases, link targets, and structural headings `How it works` and `Further reading`. The Dictionary shows the English name alongside the Chinese name and includes both in search.
4. Run `pnpm build`, fix validation errors, and check both `/dictionary/<slug>` and `/zh/dictionary/<slug>`.

## Inline MDX demos

Keep the paired Markdown files. The dictionary compiles standalone MDX component blocks on the server and renders ordinary paragraphs and links as before. Place the same component in both languages, separated from the surrounding paragraphs by blank lines. For example, the APY article asks readers to compare two months with twelve.

```mdx
Leave the first month's interest in the account. How much more will you earn by the end of the year?

<CompoundInterest />
```

Use one demo per article when changing an input reveals a threshold, comparison or causal relationship. Put it next to the example and keep the explanation understandable without the control. Use plain prose for definitions that need no experiment.

For a nonnumeric interaction, register its bilingual title in [lab-titles.ts](../app/dictionary/lab-titles.ts) and its client component in [concept-lab.tsx](../app/dictionary/concept-lab.tsx). Use shared state for both locales and keep all examples local.

For numerical experiments, choose a component from [experiment-data.ts](../app/dictionary/experiment-data.ts) or add a named case there with bilingual labels, assumptions and feedback. The supported syntax is a standalone self-closing tag without props. Keep imports, expressions and executable logic out of the content. The numbered steps and source list retain their existing formats.

Match the interaction to the question. Use a sequence for message delivery, a choice of execution order for competing payments, a seat map for votes, or a curve for changing rates. Use the default paired bars for a direct comparison. Register custom controls in [experiment-controls.tsx](../app/dictionary/experiment-controls.tsx). For actions such as submitting a permit or publishing a report, see [scenarios.tsx](../app/dictionary/scenarios.tsx). Distinguish editing the input from applying it, and check that Reset restores both. Keep the numerical results in the shared readings so both languages show the same outcome.

Check the initial reading, endpoints and reset in both languages. Verify the arithmetic against the article and try keyboard controls and a narrow touchscreen.

Run `node --experimental-strip-types --test app/dictionary/experiment-data.test.mjs` from the repository root to check paired demos, translated readings and worked examples.
