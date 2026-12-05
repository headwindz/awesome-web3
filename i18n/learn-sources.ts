import type { SourceFormat, SourceId } from '../data/learn/sources'
import type { Locale } from '../lib/locale'

type SourceMessages = {
  formats: Record<SourceFormat, string>
  sources: Record<SourceId, { title: string; description: string }>
}

export const learnSourceMessages = {
  en: {
    formats: {
      paper: "Paper",
      reading: "Reading",
      documentation: "Documentation",
      standard: "Standard",
      videoCourse: "Video course",
      learningPath: "Learning path",
    },
    sources: {
      bitcoin: {
        title: "Bitcoin whitepaper",
        description:
          "Primary paper. Focus on transactions, timestamping, and proof of work. The Bitcoin model differs from Ethereum.",
      },
      web3: {
        title: "Ethereum: What is Web3?",
        description:
          "Beginner reading on access, ownership, and limitations. An Ethereum ecosystem perspective.",
      },
      nodes: {
        title: "Ethereum nodes and clients",
        description:
          "Optional technical depth on independent validation and the roles of clients.",
      },
      accounts: {
        title: "Ethereum accounts",
        description:
          "Distinguish account state, signing keys, and contract accounts.",
      },
      tx: {
        title: "Ethereum transactions",
        description:
          "Inspect fields, transaction lifecycle, and execution. No code exercise required.",
      },
      gas: {
        title: "Ethereum gas and fees",
        description:
          "Review gas units, fee caps, base fees, and priority fees.",
      },
      consensus: {
        title: "Consensus mechanisms",
        description:
          "Compare agreement rules with execution validity.",
      },
      pos: {
        title: "Ethereum proof of stake",
        description:
          "Explore validators, attestations, checkpoints, and finality.",
      },
      governance: {
        title: "Ethereum governance",
        description:
          "How protocol change is coordinated outside a simple token vote.",
      },
      contract: {
        title: "Introduction to smart contracts",
        description:
          "Review deterministic rules, state, and contract interactions.",
      },
      security: {
        title: "Smart contract security",
        description:
          "Deeper reading on security assumptions. An audit is evidence, not a guarantee.",
      },
      erc20: {
        title: "ERC-20 token standard",
        description:
          "Primary standard. Read the descriptions of balances, transfers, and allowances.",
      },
      erc721: {
        title: "ERC-721 NFT standard",
        description:
          "Primary standard for identifiable tokens. It does not define copyright or hosting promises.",
      },
      permit: {
        title: "ERC-2612 signed approvals",
        description:
          "Optional depth on permit, deadline, domain, and nonce.",
      },
      oracle: {
        title: "Ethereum oracles",
        description:
          "How outside data reaches deterministic contracts and adds dependencies.",
      },
      stable: {
        title: "Stablecoins explained",
        description:
          "Compare backing mechanisms and the assumptions behind a price target.",
      },
      uniswap: {
        title: "How Uniswap works",
        description:
          "Primary protocol explanation. Our pool example uses a simple constant-product model, not concentrated liquidity.",
      },
      aave: {
        title: "Aave: borrowing and liquidations",
        description:
          "Read the health-factor definition. Actual thresholds and liquidation rules depend on the market.",
      },
      scaling: {
        title: "Ethereum scaling",
        description:
          "Compare moving execution with increasing base-layer capacity.",
      },
      optimistic: {
        title: "Optimistic rollups",
        description:
          "Review batches, challenges, and withdrawal assumptions.",
      },
      validity: {
        title: "Zero-knowledge rollups",
        description:
          "Review validity proofs and state reconstruction. Validity does not automatically mean privacy.",
      },
      bridges: {
        title: "Blockchain bridges",
        description:
          "Compare bridge designs, custody, validation, and failure modes.",
      },
      availability: {
        title: "Data availability",
        description:
          "Why a commitment is insufficient if participants cannot obtain the underlying data.",
      },
      ipfs: {
        title: "What is IPFS?",
        description:
          "Primary introduction to content addressing and peer-to-peer retrieval.",
      },
      pinning: {
        title: "IPFS pinning",
        description:
          "Understand retention responsibilities behind a content identifier.",
      },
      credentials: {
        title: "W3C Verifiable Credentials 2.0",
        description:
          "Primary standard. Focus on issuer, holder, verifier, and trust.",
      },
      privacy: {
        title: "Why digital privacy matters",
        description:
          "Consider metadata, public records, and selective disclosure.",
      },
      mev: {
        title: "Maximal extractable value",
        description:
          "Explore ordering, arbitrage, liquidations, and sandwich attacks.",
      },
      mit: {
        title: "MIT: Blockchain and Money",
        description:
          "Optional full lecture course from 2018. Use for money, ledgers, and tradeoffs; its protocol and market details are historical.",
      },
      hub: {
        title: "Ethereum learning hub",
        description:
          "Optional guided readings and learning resources. Choose the topic you want to revisit.",
      },
    },
  },
  'zh-CN': {
    formats: {
      paper: "论文",
      reading: "阅读材料",
      documentation: "技术文档",
      standard: "标准",
      videoCourse: "视频课程",
      learningPath: "学习路径",
    },
    sources: {
      bitcoin: {
        title: "比特币白皮书",
        description:
          "基本的论文。专注于交易，时间和工作量证明。比特币模型与以太坊不同。",
      },
      web3: {
        title: "以太坊：什么是 Web3？",
        description:
          "开始阅读关于访问，所有权和限制。一个以太坊生态系统的视角。",
      },
      nodes: {
        title: "以太坊节点与客户端",
        description:
          "独立验证和客户的角色的可选技术深度",
      },
      accounts: {
        title: "以太坊账户",
        description:
          "区分账户状态，签字密钥和合约账户。",
      },
      tx: {
        title: "以太坊交易",
        description:
          "检查领域，交易生命周期和执行。没有必要的代码练习。",
      },
      gas: {
        title: "以太坊 Gas 与手续费",
        description:
          "审查燃气单位，费用上限，基本费用和优先费用。",
      },
      consensus: {
        title: "共识机制",
        description:
          "与执行有效性进行比较。",
      },
      pos: {
        title: "以太坊权益证明",
        description:
          "检查验证者，证书，检查站和最终性。",
      },
      governance: {
        title: "以太坊治理",
        description:
          "如何协调协议的变化，",
      },
      contract: {
        title: "智能合约简介",
        description:
          "审查确定性规则，状态和合约相互作用。",
      },
      security: {
        title: "智能合约安全",
        description:
          "更多关于安全假设的阅读审计是证据，而不是保证。",
      },
      erc20: {
        title: "ERC-20 代币标准",
        description:
          "基本标准。阅读余额，转账和授权额度的描述。",
      },
      erc721: {
        title: "ERC-721 NFT 标准",
        description:
          "对可识别代币的主要标准。它没有定义版权或托管承诺。",
      },
      permit: {
        title: "ERC-2612 签名授权",
        description:
          "在许可证，截止日期，域名和非许可证上，可选择深度。",
      },
      oracle: {
        title: "以太坊预言机",
        description:
          "外部数据如何达到确定性合约并增加依赖性。",
      },
      stable: {
        title: "稳定币简介",
        description:
          "比较支持机制和价格目标背后的假设。",
      },
      uniswap: {
        title: "Uniswap 的运行机制",
        description:
          "基本协议解释。我们的游泳池例子采用简单的恒定乘积模型，而不是集中流动性。",
      },
      aave: {
        title: "Aave 借款与清算",
        description:
          "了解健康因子的定义。实际清算阈值及规则因市场而异。",
      },
      scaling: {
        title: "以太坊扩容",
        description:
          "与增加基础层容量进行移动执行进行比较。",
      },
      optimistic: {
        title: "乐观 Rollup",
        description:
          "审查批量，挑战和退出假设。",
      },
      validity: {
        title: "零知识 Rollup",
        description:
          "审查有效性证明和状态重建。有效性并不意味着隐私。",
      },
      bridges: {
        title: "区块链跨链桥",
        description:
          "比较跨链桥设计，保养，验证和故障模式。",
      },
      availability: {
        title: "数据可用性",
        description:
          "如果参与者无法获得底层数据，为什么承诺不够。",
      },
      ipfs: {
        title: "什么是 IPFS？",
        description:
          "主要介绍内容处理和同行检索。",
      },
      pinning: {
        title: "IPFS 固定（Pinning）",
        description:
          "了解内容识别器背后的保留责任。",
      },
      credentials: {
        title: "W3C 可验证凭证 2.0",
        description:
          "基本标准。专注于发行人，持有者，验证者和信任者。",
      },
      privacy: {
        title: "数字隐私为何重要",
        description:
          "举个例子，我们可以考虑超级数据，公开记录和选择性披露。",
      },
      mev: {
        title: "最大可提取价值（MEV）",
        description:
          "探索订单，对 arbitrage，清算和三明治攻击。",
      },
      mit: {
        title: "MIT《区块链与货币》",
        description:
          "从2018年开始的可选全讲座课程。它用于货币，账本和交易；它的协议和市场细节是历史性的。",
      },
      hub: {
        title: "以太坊学习中心",
        description:
          "选择性指导阅读和学习资源。选择你想重访的主题。",
      },
    },
  },
} satisfies Record<Locale, SourceMessages>
