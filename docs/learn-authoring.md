# Learn lesson authoring

1. Create `data/learn/lessons/<lesson-id>/en.md` and `zh.md` in the same folder. Use [why-web3/en.md](../data/learn/lessons/why-web3/en.md) and [why-web3/zh.md](../data/learn/lessons/why-web3/zh.md) as templates for a standard lesson. Put the localized title and objectives in frontmatter.
2. Add a record to [lesson-order.ts](../data/learn/lesson-order.ts) in teaching order. Set `id` to the folder name and supply `chapter`, `resources`, `demo`, and `correct`. The `correct` array holds one zero-based answer index per quiz question. Keep existing IDs, question order, and answer positions stable so lesson links and saved answers keep working in both languages.
3. Reuse source IDs from [sources.ts](../data/learn/sources.ts) where possible. For each new source, define the shared URL and format there, then add bilingual titles and descriptions in [learn-sources.ts](../i18n/learn-sources.ts). If you add a chapter, update its registration in [chapters.ts](../data/learn/chapters.ts) and translate its title and description in [learn.ts](../i18n/learn.ts).

## Lesson format

Write the lead and lesson paragraphs in the body with level-two headings, and keep the two closing headings as written in each language.

- In the `learn-demo` fence, write a level-three title, a note, and a four-item label list. Give each step a level-three heading in the form `Label | Title`, a body paragraph, a status paragraph, and four list values in label order.
- In the `learn-quiz` fence, start each question with a level-three heading. List the translated answer choices as Markdown bullets in the order defined by the shared answer key. Follow the list with an explanation.
- The [wallet walkthrough](../data/learn/lessons/wallet-lesson/en.md) uses eight level-two section headings in link order. Each section has a lead and one `<!-- experiment -->` marker. The `wallet-experiments` fence contains translated experiment labels and descriptions. Shared icons, site addresses, and asset symbols are in `shared-experiments.json`. The final quiz uses `learn-quiz`.

Reusable lesson UI lives in `components/learn/`. For shared demo and wallet UI text, call `t()` with a stable message ID and define both languages under that ID in `i18n/learn-text.ts`. Wallet simulation, demonstration calculations, and progress storage live in `lib/learn/`.

## Verify the lesson

Run `pnpm test:learn`. Open the lesson from the course outline on `/learn` and `/zh/learn` and check the demo, quiz, and source links in both languages.
