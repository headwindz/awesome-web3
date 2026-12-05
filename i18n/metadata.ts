import { localizedMetadata, type Locale } from '@/lib/locale'

const en = {
  '/': {
    title: 'Awesome Web3',
    description: 'Follow the events that shaped Web3 and blockchain technology.',
  },
  '/learn': {
    title: 'Learn Web3 · Awesome Web3',
    description: 'Learn Web3 through explainers, interactive examples, and quizzes.',
  },
  '/resources': {
    title: 'Web3 Resources · Awesome Web3',
    description: 'Curated resources for learning Web3 and decentralized technology.',
  },
  '/dictionary': {
    title: 'Web3 Dictionary | Awesome Web3',
    description: 'Browse Web3 terms by topic or search the dictionary.',
  },
}

const zh = {
  '/': {
    title: 'Web3 时间线 · Awesome Web3',
    description: '回顾塑造 Web3 和区块链技术的关键事件。',
  },
  '/learn': {
    title: '学习 Web3 · Awesome Web3',
    description: '通过概念讲解、互动示例和测验学习 Web3。',
  },
  '/resources': {
    title: 'Web3 学习资源 · Awesome Web3',
    description: '精选 Web3、区块链和去中心化技术学习资源。',
  },
  '/dictionary': {
    title: 'Web3 词典 · Awesome Web3',
    description: '按主题浏览或搜索 Web3 术语。',
  },
} satisfies typeof en

const messages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>

export function pageMetadata(path: keyof typeof en, locale: Locale) {
  const { title, description } = messages[locale][path]
  return localizedMetadata(path, locale, title, description)
}
