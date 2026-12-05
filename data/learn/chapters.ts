export const chapterKeys = [
  'foundations',
  'wallets',
  'transactions',
  'consensus',
  'contracts',
  'defi',
  'scaling',
  'applications',
] as const

export type ChapterKey = (typeof chapterKeys)[number]
