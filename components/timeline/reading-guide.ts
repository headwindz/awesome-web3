import type { Locale } from '@/lib/locale'

export const eras = [
  {
    years: '2008–2013',
    title: {
      en: 'Bitcoin makes peer-to-peer money possible',
      'zh-CN': "比特币让点对点支付成为可能",
    },
    summary: {
      en: 'Satoshi Nakamoto proposed a way to send digital money without a bank. Bitcoin went live in 2009, letting people agree on a shared record of payments. A pizza purchase the following year showed what that meant in everyday life.',
      'zh-CN': "中本聪提出了一种无需银行即可发送数字货币的方法。比特币于 2009 年上线，让参与者能就共享的支付记录达成一致。次年的披萨交易展示了它在日常生活中的用途。",
    },
    milestones: [
      { slug: 'bitcoin-white-paper', label: { en: 'The Bitcoin whitepaper', 'zh-CN': "比特币白皮书" } },
      { slug: 'bitcoin-genesis-block', label: { en: 'The first Bitcoin block', 'zh-CN': "比特币的第一个区块" } },
      { slug: 'bitcoin-pizza-day', label: { en: 'Bitcoin Pizza Day', 'zh-CN': "比特币披萨日" } },
    ],
  },
  {
    years: '2014–2016',
    title: {
      en: 'Ethereum makes blockchains programmable',
      'zh-CN': "以太坊让区块链可以编程",
    },
    summary: {
      en: 'Ethereum let developers publish programs called smart contracts on a shared network. When an exploit drained funds from an early project called The DAO, the community split over whether to change the chain to recover them.',
      'zh-CN': "以太坊让开发者可以在共享网络上部署名为智能合约的程序。早期项目 The DAO 因漏洞遭遇资金流失，社区就是否修改区块链以追回资金产生了分歧。",
    },
    milestones: [
      { slug: 'ethereum-mainnet-launch', label: { en: 'Ethereum goes live', 'zh-CN': "以太坊主网上线" } },
      { slug: 'the-dao-hack', label: { en: 'The DAO hack', 'zh-CN': "The DAO 遭攻击" } },
      { slug: 'ethereum-classic-fork', label: { en: 'The Ethereum Classic fork', 'zh-CN': "以太坊经典分叉" } },
    ],
  },
  {
    years: '2017–2019',
    title: {
      en: 'Tokens give blockchains new uses',
      'zh-CN': "代币扩展了区块链的用途",
    },
    summary: {
      en: 'CryptoKitties showed how tokens could represent unique collectibles. Dai aimed to keep a token’s value close to a dollar, and Uniswap let people trade tokens through shared pools. These experiments laid the groundwork for a wave of financial apps.',
      'zh-CN': "CryptoKitties 展示了代币如何代表独一无二的收藏品。Dai 试图将代币价值维持在一美元附近，Uniswap 则让用户通过共享流动性池交易代币。这些实验为后来的金融应用奠定了基础。",
    },
    milestones: [
      { slug: 'cryptokitties-launch', label: { en: 'CryptoKitties launches', 'zh-CN': "CryptoKitties 上线" } },
      { slug: 'makerdao-dai-launch', label: { en: 'Dai launches', 'zh-CN': "Dai 上线" } },
      { slug: 'uniswap-launch', label: { en: 'Uniswap launches', 'zh-CN': "Uniswap 上线" } },
      { slug: 'binance-hack', label: { en: 'The 2019 Binance hack', 'zh-CN': "2019 年 Binance 遭攻击" } },
    ],
  },
  {
    years: '2020–2021',
    title: {
      en: 'DeFi and NFTs find larger audiences',
      'zh-CN': "DeFi 和 NFT 吸引更多用户",
    },
    summary: {
      en: 'During DeFi Summer, token rewards drew people to on-chain lending and trading. A year later, high-profile NFT sales brought digital collectibles into mainstream conversation. Meanwhile, Ethereum’s Beacon Chain began running proof of stake alongside the main network.',
      'zh-CN': "DeFi 夏季期间，代币奖励吸引了更多用户尝试链上借贷和交易。次年，广受关注的 NFT 拍卖让数字收藏品进入大众视野。与此同时，以太坊信标链开始与主网并行运行，采用权益证明。",
    },
    milestones: [
      { slug: 'defi-summer', label: { en: 'DeFi Summer', 'zh-CN': "DeFi 夏季" } },
      { slug: 'ethereum-beacon-chain-launch', label: { en: 'The Beacon Chain launches', 'zh-CN': "信标链上线" } },
      { slug: 'nft-boom-beeple', label: { en: 'Beeple and the NFT boom', 'zh-CN': "Beeple 与 NFT 热潮" } },
    ],
  },
  {
    years: '2022–2023',
    title: {
      en: 'Crypto faces a crisis of trust',
      'zh-CN': "加密行业面临信任危机",
    },
    summary: {
      en: 'Terra’s collapse exposed how losses could spread across crypto lenders and funds. FTX’s failure raised a different question about trusting exchanges to hold customer assets. In the same period, Ethereum’s Merge handed responsibility for securing its ledger to proof of stake.',
      'zh-CN': "Terra 的崩溃暴露了亏损如何在加密借贷机构和基金之间传导。FTX 倒闭则引发了有关交易所托管客户资产的信任问题。同一时期，以太坊通过合并将账本安全交由权益证明机制保障。",
    },
    milestones: [
      { slug: 'terra-luna-collapse', label: { en: 'Terra collapses', 'zh-CN': "Terra 崩溃" } },
      { slug: 'ethereum-merge', label: { en: 'Ethereum completes the Merge', 'zh-CN': "以太坊完成合并" } },
      { slug: 'ftx-collapse', label: { en: 'FTX collapses', 'zh-CN': "FTX 倒闭" } },
    ],
  },
  {
    years: '2024–2025',
    title: {
      en: 'Crypto broadens access and lowers costs',
      'zh-CN': "加密资产扩大可及性，网络降低使用成本",
    },
    summary: {
      en: 'Spot ETFs brought Bitcoin and Ether to conventional brokerage accounts. Ethereum expanded capacity for Layer 2 networks with Dencun and Fusaka, while the U.S. GENIUS Act set federal rules for payment stablecoins.',
      'zh-CN': "现货 ETF 让投资者可以通过传统证券账户买卖跟踪比特币和以太币的产品。以太坊通过 Dencun 和 Fusaka 为二层网络扩容，美国《GENIUS 法案》则为支付型稳定币设立了联邦监管规则。",
    },
    milestones: [
      { slug: 'bitcoin-etf-approval', label: { en: 'US spot Bitcoin ETFs are approved', 'zh-CN': "美国批准现货比特币 ETF" } },
      { slug: 'ethereum-dencun-upgrade', label: { en: 'Ethereum activates Dencun', 'zh-CN': "以太坊启用 Dencun 升级" } },
      { slug: 'ethereum-pectra-upgrade', label: { en: 'Ethereum activates Pectra', 'zh-CN': "以太坊启用 Pectra 升级" } },
      { slug: 'stablecoin-legislation', label: { en: 'The U.S. signs the GENIUS Act into law', 'zh-CN': "美国签署《GENIUS 法案》" } },
      { slug: 'ethereum-fusaka-upgrade', label: { en: 'Ethereum activates Fusaka', 'zh-CN': "以太坊启用 Fusaka 升级" } },
    ],
  },
  {
    years: '2026',
    title: {
      en: 'Blockchains become part of financial infrastructure',
      'zh-CN': "区块链成为金融基础设施的一部分",
    },
    summary: {
      en: 'Hong Kong licensed its first stablecoin issuers, and the EU reached its final MiCA transition deadline. DTCC launched a service to tokenize select securities, while Solana upgraded its consensus and the Binance hack put custody risk back in focus. In December, Malaysia listed its first spot Bitcoin ETF.',
      'zh-CN': "香港向首批稳定币发行商发放牌照，欧盟 MiCA 最终过渡期届满。DTCC 推出面向部分证券的代币化服务，Solana 升级了共识机制，Binance 遭攻击使托管风险再次受到关注。12 月，马来西亚上市首只现货比特币 ETF。",
    },
    milestones: [
      { slug: 'sec-cftc-crypto-interpretation', label: { en: 'U.S. regulators clarify how securities laws apply to crypto', 'zh-CN': "美国监管机构明确证券法如何适用于加密资产" } },
      { slug: 'hong-kong-first-stablecoin-licenses', label: { en: 'Hong Kong grants its first stablecoin issuer licences', 'zh-CN': "香港发放首批稳定币发行牌照" } },
      { slug: 'mica-transition-ends', label: { en: 'The EU’s final MiCA transition period ends', 'zh-CN': "欧盟 MiCA 最终过渡期结束" } },
      { slug: 'x402-foundation-launch', label: { en: 'The x402 Foundation begins operations', 'zh-CN': "x402 基金会开始运作" } },
      { slug: 'circle-arc-mainnet', label: { en: 'Circle launches Arc mainnet', 'zh-CN': "Circle 推出 Arc 主网" } },
      { slug: 'occ-genius-act-final-rule', label: { en: 'The OCC finalizes its GENIUS Act rule', 'zh-CN': "美国货币监理署敲定《GENIUS 法案》实施规则" } },
      { slug: 'solana-alpenglow', label: { en: 'Solana activates Alpenglow', 'zh-CN': "Solana 启用 Alpenglow" } },
      { slug: 'dtcc-tokenization-launch', label: { en: 'DTCC launches its tokenization service', 'zh-CN': "DTCC 推出代币化服务" } },
      { slug: 'binance-custody-theft', label: { en: 'The 2026 Binance hack', 'zh-CN': "2026 年 Binance 遭攻击" } },
      { slug: 'stellar-bell-protocol-30', label: { en: 'Stellar activates the Bell upgrade', 'zh-CN': "Stellar 启用 Bell 升级" } },
      { slug: 'ethereum-glamsterdam-hoodi-plan', label: { en: 'Ethereum announces its next Glamsterdam testnet step', 'zh-CN': "以太坊公布 Glamsterdam 测试网的下一步计划" } },
      { slug: 'malaysia-first-spot-bitcoin-etf', label: { en: 'Malaysia lists its first spot Bitcoin ETF', 'zh-CN': "马来西亚上市首只现货比特币 ETF" } },
    ],
  },
] satisfies {
  years: string
  title: Record<Locale, string>
  summary: Record<Locale, string>
  milestones: { slug: string; label: Record<Locale, string> }[]
}[]
