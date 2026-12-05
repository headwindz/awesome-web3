# Dictionary authoring

1. For a new term, check `data/dictionary/` for the term and its aliases. Choose a topic ID from [`app/dictionary/topic.ts`](../app/dictionary/topic.ts) and a unique lowercase, hyphen-separated slug.
2. Create or edit `data/dictionary/<topic>/<slug>.md` using the [README template](../README.md#adding-a-new-dictionary-term). Match the frontmatter topic to the folder. Keep the filename stable when updating a term because it sets the public URL.
3. Run `pnpm build`, fix any validation errors, and confirm the entry is available at `/dictionary/<slug>`.
