import type { Locale } from '@/lib/locale'

const en = {
  categories: {
    All: 'All',
    Documentation: 'Documentation',
    Solidity: 'Solidity',
    Courses: 'Courses',
    'Learning Resources': 'Learning Resources',
    'Developer Tools': 'Developer Tools',
    'Video Content': 'Video Content',
    Newsletters: 'Newsletters',
    'News & Updates': 'News & Updates',
    Careers: 'Careers',
    Roadmap: 'Roadmap',
  },
  intro: 'Curated links to help you learn more about Web3, blockchain, and decentralized technology',
  title: 'Resources',
}

const zh = {
  categories: {
    All: '全部',
    Documentation: '文档',
    Solidity: 'Solidity',
    Courses: '课程',
    'Learning Resources': '学习资料',
    'Developer Tools': '开发工具',
    'Video Content': '视频',
    Newsletters: '电子通讯',
    'News & Updates': '新闻与动态',
    Careers: '职业机会',
    Roadmap: '路线图',
  },
  intro: '精选 Web3、区块链和去中心化技术学习资源',
  title: '学习资源',
} satisfies typeof en

export const resourcesMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
