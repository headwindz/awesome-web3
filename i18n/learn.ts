import type { ChapterKey } from '@/data/learn/chapters'
import type { Locale } from '@/lib/locale'

const en = {
  chapters: {
    foundations: {
      title: 'The big picture',
      description: 'Understand why shared ledgers exist, and when they help.',
    },
    wallets: {
      title: 'Wallets, ownership, and safety',
      description: 'Understand what you control and what you authorize.',
    },
    transactions: {
      title: 'Follow a transaction',
      description: 'Trace a payment from signing to settlement.',
    },
    consensus: {
      title: 'How networks agree',
      description: 'See how independent participants agree on history.',
    },
    contracts: {
      title: 'Smart contracts and tokens',
      description: 'Understand programmable rules and digital ownership.',
    },
    defi: {
      title: 'DeFi mechanisms',
      description: 'Follow the assets, incentives, and dependencies.',
    },
    scaling: {
      title: 'Scaling and moving between chains',
      description: 'Understand what changes beyond the base layer.',
    },
    applications: {
      title: 'Applications and critical judgment',
      description: 'Ask better questions about an unfamiliar application.',
    },
  } satisfies Record<ChapterKey, { title: string; description: string }>,
  heroFirst: "Learn Web3,",
  heroSecond: "one idea at a time.",
  check: 'Check your understanding',
  chooseLesson: 'Choose a lesson',
  completedLessons: (complete: number) => `${complete} of 32 lessons complete.`,
  continue: 'Continue learning',
  continueWallet: 'Continue: Accounts, keys, and recovery',
  explain: 'Try explaining it',
  intro: 'Understand the mechanisms, follow the assets, and learn to ask better questions. A complete path for curious readers. No coding required.',
  length: '8 chapters · 32 lessons · Interactive examples and understanding checks',
  loading: 'Loading saved course progress…',
  name: 'Learn',
  overview: '← Course overview',
  path: 'Your learning path',
  pathIntro: 'Follow the sequence or open a question that interests you.',
  progress: (count: number) => `${count} of 32 complete`,
  remember: 'Remember',
  saved: 'Progress is saved in this browser.',
  sources: 'Continue with primary sources',
  start: 'Start with the big picture',
  temporary: 'Storage is unavailable. Progress lasts for this session.',
  title: 'Learn Web3 · Awesome Web3',
}

const zh = {
  chapters: {
    foundations: {
      title: '整体概览',
      description: '理解共享账本为何存在，以及它何时有用。',
    },
    wallets: {
      title: '钱包、所有权与安全',
      description: '了解你控制什么，又授权了什么。',
    },
    transactions: {
      title: '追踪一笔交易',
      description: '从签名开始，追踪一笔付款直至结算。',
    },
    consensus: {
      title: '网络如何达成共识',
      description: '了解独立参与者如何就历史记录达成一致。',
    },
    contracts: {
      title: '智能合约与代币',
      description: '理解可编程规则与数字资产所有权。',
    },
    defi: {
      title: 'DeFi 运作机制',
      description: '追踪资产、激励和依赖关系。',
    },
    scaling: {
      title: '扩容与跨链',
      description: '理解操作离开基础层后有哪些变化。',
    },
    applications: {
      title: '应用与独立判断',
      description: '学会向陌生应用提出更好的问题。',
    },
  },
  heroFirst: "学习 Web3，",
  heroSecond: "从一个概念开始。",
  check: '检验理解',
  chooseLesson: '选择一课',
  completedLessons: (complete: number) => `已完成 ${complete} / 32 课。`,
  continue: '继续学习',
  continueWallet: '继续学习：账户、密钥与恢复',
  explain: '试着解释一下',
  intro: '理解运行机制，追踪资产流向，学会提出更好的问题。这是一条完整的学习路径，无需编程基础。',
  length: '8 章 · 32 课 · 互动示例与测验',
  loading: '正在读取已保存的课程进度…',
  name: '学习',
  overview: '← 课程概览',
  path: '学习路径',
  pathIntro: '按顺序学习，或直接打开你感兴趣的问题。',
  progress: (count: number) => `已完成 ${count} / 32 课`,
  remember: '记住这一点',
  saved: '进度保存在此浏览器中。',
  sources: '继续阅读一手资料',
  start: '从整体概览开始',
  temporary: '浏览器存储不可用，进度仅保留到本次会话结束。',
  title: '学习 Web3 · Awesome Web3',
} satisfies typeof en

export const learnMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
