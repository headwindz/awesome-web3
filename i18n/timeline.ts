import type { Locale } from '@/lib/locale'

const en = {
  videoTitle: 'Web3 in Motion',
  videoInfo: '27 milestones · 2:50',
  heroFirst: "The future has",
  heroSecond: "a ",
  heroAccent: "history.",
  heading: 'Web3 history at a glance',
  intro: 'From Bitcoin’s first block to decentralized finance. Follow the turning points that shaped Web3 in one quick read.',
  milestones: 'Explore milestones',
  newest: 'Newest first',
  oldest: 'Oldest first',
  switchToNewest: 'Oldest first. Switch to newest first',
  switchToOldest: 'Newest first. Switch to oldest first',
}

const zh = {
  videoTitle: 'Web3 大事记',
  videoInfo: '27 个里程碑 · 英文版 · 2:50',
  heroFirst: "未来也有",
  heroSecond: "一段",
  heroAccent: "历史。",
  heading: 'Web3 历史回顾',
  intro: '从比特币创世区块到去中心化金融，快速了解塑造 Web3 的关键转折。',
  milestones: '查看里程碑',
  newest: '从新到旧',
  oldest: '从旧到新',
  switchToNewest: '从旧到新。切换为从新到旧',
  switchToOldest: '从新到旧。切换为从旧到新',
} satisfies typeof en

export const timelineMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
