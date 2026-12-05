# Timeline event authoring

1. Create `data/events/YYYY/MM/<event-slug>/en.mdx` and `zh.mdx` in the same folder. Use the event's year, two-digit month, and a unique lowercase, hyphen-separated slug. The Timeline discovers events from these folders.
2. Follow the [Bitcoin whitepaper recap](../data/events/2008/10/bitcoin-white-paper/en.mdx) for the MDX format. Set a localized `title` and use matching `date` and `tags` values in both files. The folder determines where the event appears on the Timeline. Cite primary sources in both recaps and preserve their URLs when translating link labels. Mark scheduled events as scheduled.
3. To feature the event as a milestone, add its folder slug and both labels to the appropriate era in the [homepage reading guide](../components/timeline/reading-guide.ts). The build checks that each featured milestone has both recaps.
4. Run `pnpm build` and verify that the event appears in the expected month on `/` and `/zh`.
