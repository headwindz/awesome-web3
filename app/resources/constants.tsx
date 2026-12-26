import type { Locale } from '@/lib/locale'
import {
  FileTextIcon,
  ReaderIcon,
  RocketIcon,
  CodeIcon,
  VideoIcon,
  EnvelopeClosedIcon,
  UpdateIcon,
  BackpackIcon,
  CubeIcon,
  DrawingPinFilledIcon,
} from '@radix-ui/react-icons'

export enum Category {
  All = 'All',
  Documentation = 'Documentation',
  Solidity = 'Solidity',
  Courses = 'Courses',
  LearningResources = 'Learning Resources',
  DeveloperTools = 'Developer Tools',
  VideoContent = 'Video Content',
  Newsletters = 'Newsletters',
  NewsAndUpdates = 'News & Updates',
  Careers = 'Careers',
  Roadmap = 'Roadmap',
}

export type Resource = {
  title: string
  description: Record<Locale, string>
  url: string
  category: Category
}

export const CATEGORIES_LIST = [
  { name: Category.All, icon: null, color: '' },
  {
    name: Category.Documentation,
    icon: FileTextIcon,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: Category.Courses,
    icon: ReaderIcon,
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: Category.LearningResources,
    icon: RocketIcon,
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: Category.Solidity,
    icon: CubeIcon,
    color: 'from-slate-500 to-gray-500',
  },
  {
    name: Category.DeveloperTools,
    icon: CodeIcon,
    color: 'from-orange-500 to-red-500',
  },
  {
    name: Category.VideoContent,
    icon: VideoIcon,
    color: 'from-rose-500 to-pink-500',
  },
  {
    name: Category.Newsletters,
    icon: EnvelopeClosedIcon,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    name: Category.NewsAndUpdates,
    icon: UpdateIcon,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    name: Category.Roadmap,
    icon: DrawingPinFilledIcon,
    color: 'from-sky-500 to-blue-500',
  },
  {
    name: Category.Careers,
    icon: BackpackIcon,
    color: 'from-teal-500 to-cyan-500',
  },
]

export const RESOURCES: Resource[] = [
  {
    title: 'Bitcoin Whitepaper',
    description: {
      en: 'The original Bitcoin paper by Satoshi Nakamoto',
      'zh-CN': '中本聪撰写的比特币原始论文。',
    },
    url: 'https://bitcoin.org/bitcoin.pdf',
    category: Category.Documentation,
  },
  {
    title: 'Ethereum Whitepaper',
    description: {
      en: "Vitalik Buterin's vision for Ethereum",
      'zh-CN': 'Vitalik Buterin 对以太坊的构想。',
    },
    url: 'https://ethereum.org/en/whitepaper/',
    category: Category.Documentation,
  },
  {
    title: 'Ethereum Yellow Paper',
    description: {
      en: 'Technical specification of Ethereum',
      'zh-CN': '以太坊的技术规范。',
    },
    url: 'https://ethereum.github.io/yellowpaper/paper.pdf',
    category: Category.Documentation,
  },
  {
    title: 'Introduction to Bitcoin, Web3 and Blockchain',
    description: {
      en: 'Comprehensive introduction to Web3 fundamentals',
      'zh-CN': '系统介绍 Web3 的基础知识。',
    },
    url: 'https://www.web3brand.io/p/web3-101-materials',
    category: Category.Documentation,
  },
  {
    title: 'Binance Academy - Beginner Track',
    description: {
      en: 'Highly recommended beginner course by Binance',
      'zh-CN': '币安推出的入门课程。',
    },
    url: 'https://academy.binance.com/en/track/beginner-track',
    category: Category.Courses,
  },
  {
    title: 'Binance Academy - Intermediate Track',
    description: {
      en: 'Intermediate level crypto concepts',
      'zh-CN': '讲解进阶加密货币概念。',
    },
    url: 'https://academy.binance.com/en/track/intermediate-track',
    category: Category.Courses,
  },
  {
    title: 'Web3 and Blockchain Fundamentals',
    description: {
      en: 'Coursera course on Web3 basics',
      'zh-CN': 'Coursera 上的 Web3 基础课程。',
    },
    url: 'https://www.coursera.org/learn/web3-blockchain-fundamentals',
    category: Category.Courses,
  },
  {
    title: 'How to Get Into Blockchain',
    description: {
      en: 'Career guidance for blockchain professionals',
      'zh-CN': '面向区块链从业者的职业指南。',
    },
    url: 'https://www.coursera.org/learn/how-to-get-into-blockchain/',
    category: Category.Courses,
  },
  {
    title: 'Bitcoin and Cryptocurrency Technologies',
    description: {
      en: 'In-depth technical cryptocurrency course',
      'zh-CN': '深入讲解加密货币技术的课程。',
    },
    url: 'https://www.coursera.org/learn/cryptocurrency',
    category: Category.Courses,
  },
  {
    title: 'Hackquest Learning Track',
    description: {
      en: 'Structured Web3 development learning path',
      'zh-CN': '体系化的 Web3 开发学习路径。',
    },
    url: 'https://www.hackquest.io/learning-track',
    category: Category.Courses,
  },
  {
    title: 'Web3 University',
    description: {
      en: 'Free Web3 education platform',
      'zh-CN': '免费的 Web3 教育平台。',
    },
    url: 'https://www.web3.university/',
    category: Category.Courses,
  },
  {
    title: 'MIT: Blockchain and Money',
    description: {
      en: 'MIT open course by Gary Gensler',
      'zh-CN': '由 Gary Gensler 主讲的麻省理工学院公开课。',
    },
    url: 'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/',
    category: Category.Courses,
  },
  {
    title: 'Stanford: Cryptocurrencies and Smart Contracts',
    description: {
      en: 'Stanford CS course on blockchain technology',
      'zh-CN': '斯坦福大学开设的区块链技术课程。',
    },
    url: 'https://cs251.stanford.edu/',
    category: Category.Courses,
  },
  {
    title: 'Blockchain Technology and Application',
    description: {
      en: 'Technical course on blockchain systems',
      'zh-CN': '讲解区块链系统的技术课程。',
    },
    url: 'http://zhenxiao.com/blockchain/',
    category: Category.Courses,
  },
  {
    title: 'CryptoZombies',
    description: {
      en: 'Learn Solidity by building a game',
      'zh-CN': '通过制作游戏学习 Solidity。',
    },
    url: 'https://cryptozombies.io/',
    category: Category.LearningResources,
  },
  {
    title: 'Ethereum.org Learn',
    description: {
      en: 'Official Ethereum learning hub',
      'zh-CN': '以太坊官方学习中心。',
    },
    url: 'https://ethereum.org/en/learn/',
    category: Category.LearningResources,
  },
  {
    title: 'Mastering Bitcoin',
    description: {
      en: 'Technical book explaining Bitcoin and how it works',
      'zh-CN': '介绍比特币及其工作原理的技术书籍。',
    },
    url: 'https://github.com/bitcoinbook/bitcoinbook',
    category: Category.LearningResources,
  },
  {
    title: 'Hardhat',
    description: {
      en: 'Ethereum development environment',
      'zh-CN': '以太坊开发环境。',
    },
    url: 'https://hardhat.org/',
    category: Category.DeveloperTools,
  },
  {
    title: 'Etherscan',
    description: {
      en: 'Ethereum block explorer and analytics platform',
      'zh-CN': '以太坊区块浏览器和数据分析平台。',
    },
    url: 'https://etherscan.io/',
    category: Category.DeveloperTools,
  },
  {
    title: 'Nexth',
    description: {
      en: 'Next.js boilerplate for Web3 projects',
      'zh-CN': '面向 Web3 项目的 Next.js 脚手架。',
    },
    url: 'https://github.com/wslyvh/nexth',
    category: Category.DeveloperTools,
  },
  {
    title: 'Foundry',
    description: {
      en: 'Fast, portable Ethereum toolkit',
      'zh-CN': '快速、便携的以太坊开发工具集。',
    },
    url: 'https://getfoundry.sh/',
    category: Category.DeveloperTools,
  },
  {
    title: 'Remix IDE',
    description: {
      en: 'Online Solidity IDE',
      'zh-CN': '在线 Solidity 开发环境。',
    },
    url: 'https://remix.ethereum.org/',
    category: Category.DeveloperTools,
  },
  {
    title: 'Web3.js',
    description: {
      en: 'JavaScript library for Ethereum',
      'zh-CN': '面向以太坊的 JavaScript 库。',
    },
    url: 'https://web3js.readthedocs.io/',
    category: Category.DeveloperTools,
  },
  {
    title: 'Ethers.js',
    description: {
      en: 'Complete Ethereum library',
      'zh-CN': '功能完整的以太坊开发库。',
    },
    url: 'https://docs.ethers.org/',
    category: Category.DeveloperTools,
  },
  {
    title: 'Blockchain 101 - A Visual Demo',
    description: {
      en: 'YouTube video by Anders Brownworth',
      'zh-CN': 'Anders Brownworth 制作的 YouTube 视频。',
    },
    url: 'https://www.youtube.com/watch?v=_160oMzblY8',
    category: Category.VideoContent,
  },
  {
    title: 'Next Bitcoin',
    description: {
      en: 'Educational playlist on Bitcoin',
      'zh-CN': '讲解比特币的教学视频合集。',
    },
    url: 'https://www.youtube.com/playlist?list=PLPOkajvdhrB3R3cg8KtN8Sr5bRKsYDljM',
    category: Category.VideoContent,
  },
  {
    title: 'Stability and Freedom in Chaos: The Story of Tether',
    description: {
      en: 'Documentary on stablecoins',
      'zh-CN': '关于稳定币的纪录片。',
    },
    url: 'https://www.youtube.com/watch?v=ZPaY3kdhVTw',
    category: Category.VideoContent,
  },
  {
    title: 'Finematics',
    description: {
      en: 'DeFi explained visually',
      'zh-CN': '用图解讲解去中心化金融。',
    },
    url: 'https://www.youtube.com/@Finematics',
    category: Category.VideoContent,
  },
  {
    title: 'Whiteboard Crypto',
    description: {
      en: 'Crypto concepts simplified',
      'zh-CN': '用通俗语言解释加密货币概念。',
    },
    url: 'https://www.youtube.com/@WhiteboardCrypto',
    category: Category.VideoContent,
  },
  {
    title: 'ChainFeeds',
    description: {
      en: 'Curated Web3 news and insights',
      'zh-CN': '精选 Web3 新闻与观点。',
    },
    url: 'https://substack.chainfeeds.xyz/subscribe',
    category: Category.Newsletters,
  },
  {
    title: 'The Block Newsletter',
    description: {
      en: 'Latest news and analysis of crypto markets',
      'zh-CN': '加密市场的最新新闻和分析。',
    },
    url: 'https://www.theblock.co/newsletters',
    category: Category.Newsletters,
  },
  {
    title: 'Bitcoin Breakdown',
    description: {
      en: 'Bitcoin-only twice-weekly newsletter',
      'zh-CN': '每周两期，专注比特币。',
    },
    url: 'https://www.btcbreakdown.com/subscribe',
    category: Category.Newsletters,
  },
  {
    title: 'Bay Area Times',
    description: {
      en: 'Visual daily newsletter on business and tech',
      'zh-CN': '以可视化形式呈现商业和科技资讯的每日通讯。',
    },
    url: 'https://www.bayareatimes.com/',
    category: Category.Newsletters,
  },
  {
    title: 'Bankless',
    description: {
      en: 'Master the frontier of crypto',
      'zh-CN': '帮助读者了解加密行业前沿动态。',
    },
    url: 'https://www.bankless.com/',
    category: Category.Newsletters,
  },
  {
    title: 'The Defiant',
    description: {
      en: 'Get an edge in crypto',
      'zh-CN': '帮助读者掌握加密行业动态。',
    },
    url: 'https://thedefiant.io/',
    category: Category.Newsletters,
  },
  {
    title: 'The Block',
    description: {
      en: 'Crypto news and research',
      'zh-CN': '加密行业新闻与研究。',
    },
    url: 'https://www.theblock.co/',
    category: Category.NewsAndUpdates,
  },
  {
    title: 'CoinDesk',
    description: {
      en: 'Leading blockchain news',
      'zh-CN': '区块链行业新闻。',
    },
    url: 'https://www.coindesk.com/',
    category: Category.NewsAndUpdates,
  },
  {
    title: 'Decrypt',
    description: {
      en: 'Web3 news and culture',
      'zh-CN': 'Web3 新闻与文化报道。',
    },
    url: 'https://decrypt.co/',
    category: Category.NewsAndUpdates,
  },
  {
    title: 'Anders Brownworth Blog',
    description: {
      en: 'Technical insights on blockchain',
      'zh-CN': '从技术角度解读区块链。',
    },
    url: 'https://andersbrownworth.com/',
    category: Category.NewsAndUpdates,
  },
  {
    title: 'A Better Web3',
    description: {
      en: 'Curated list of Web3 job opportunities',
      'zh-CN': '精选 Web3 招聘机会。',
    },
    url: 'https://abetterweb3.notion.site/',
    category: Category.Careers,
  },
  {
    title: 'Solidity Documentation',
    description: {
      en: 'Official Solidity language documentation',
      'zh-CN': 'Solidity 编程语言的官方文档。',
    },
    url: 'https://docs.soliditylang.org/en/latest/',
    category: Category.Solidity,
  },
  {
    title: 'Solidity Cheatsheet',
    description: {
      en: 'Handy reference for Solidity syntax and features',
      'zh-CN': '快速查阅 Solidity 的语法与功能。',
    },
    url: 'https://docs.soliditylang.org/en/latest/cheatsheet.html',
    category: Category.Solidity,
  },
  {
    title: 'Full Stack Ethereum Development Guide',
    description: {
      en: 'Comprehensive guide to full-stack Ethereum development',
      'zh-CN': '以太坊全栈开发的完整指南。',
    },
    url: 'https://dev.to/dabit3/the-complete-guide-to-full-stack-ethereum-development-3j13',
    category: Category.Solidity,
  },
  {
    title: 'Web3 Jobs',
    description: {
      en: 'Web3 Jobs: Blockchain, Smart Contract and Crypto Jobs',
      'zh-CN': '涵盖区块链、智能合约与加密行业的招聘平台。',
    },
    url: 'https://web3.career',
    category: Category.Careers,
  },
  {
    title: 'Blockend Developer Roadmap',
    description: {
      en: 'Comprehensive roadmap for blockchain developers',
      'zh-CN': '面向区块链开发者的完整路线图。',
    },
    url: 'https://github.com/envoy1084/blockend-developer-roadmap',
    category: Category.Roadmap,
  },
  {
    title: 'DeFi Developer Roadmap',
    description: {
      en: 'Roadmap for becoming a DeFi developer',
      'zh-CN': '成为 DeFi 开发者的学习路线图。',
    },
    url: 'https://github.com/OffcierCia/DeFi-Developer-Road-Map',
    category: Category.Roadmap,
  },
  {
    title: 'HackQuest Learning Track',
    description: {
      en: 'Interactive learning platform for blockchain and Web3',
      'zh-CN': '区块链和 Web3 互动学习平台。',
    },
    url: 'https://www.hackquest.io/learning-track',
    category: Category.LearningResources,
  },
  {
    title: 'Scavenger Security Labs',
    description: {
      en: 'Streamable HTTP MCP server and x402 Base USDC security audit APIs for EVM bytecode/EIP-3009 hooks, multi-chain token rug risk, Solana SPL tokens, wallets, MCP servers, and domain takeover checks',
      'zh-CN': '基于 Streamable HTTP MCP 与 x402 Base USDC 的 Web3 安全审计 API，支持 EVM 字节码与 EIP-3009 钩子、多链代币风险、Solana SPL 代币、钱包、MCP 服务及域名接管检测。',
    },
    url: 'https://api.leanupjs.org/docs',
    category: Category.DeveloperTools,
  },
]
