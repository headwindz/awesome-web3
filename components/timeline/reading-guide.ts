import type { Locale } from '@/lib/locale'

export const levels = {
  landmark: { en: 'Landmark', 'zh-CN': '里程碑' },
  major: { en: 'Major', 'zh-CN': '重要事件' },
  cultural: { en: 'Cultural', 'zh-CN': '社区文化' },
}

export const topics = {
  bitcoin: { en: 'Bitcoin', 'zh-CN': '比特币' },
  ethereum: { en: 'Ethereum', 'zh-CN': '以太坊' },
  infrastructure: { en: 'Infrastructure', 'zh-CN': '基础设施' },
  defi: { en: 'DeFi', 'zh-CN': '去中心化金融' },
  stablecoins: { en: 'Stablecoins', 'zh-CN': '稳定币' },
  nfts: { en: 'NFTs & gaming', 'zh-CN': 'NFT 与游戏' },
  governance: { en: 'Governance', 'zh-CN': '治理' },
  security: { en: 'Security & crises', 'zh-CN': '安全与危机' },
  regulation: { en: 'Regulation', 'zh-CN': '监管' },
  institutions: { en: 'Institutions', 'zh-CN': '机构参与' },
  culture: { en: 'Culture', 'zh-CN': '社区文化' },
}

export type Milestone = {
  slug: string
  topic: keyof typeof topics
  level: keyof typeof levels
  label: Record<Locale, string>
}

type Era = {
  years: string
  title: Record<Locale, string>
  summary: Record<Locale, string>
  milestones: Milestone[]
}

export const eras: Era[] = [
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
      { slug: 'bitcoin-white-paper', topic: 'bitcoin', level: 'landmark', label: { en: 'The Bitcoin whitepaper', 'zh-CN': "比特币白皮书" } },
      { slug: 'bitcoin-genesis-block', topic: 'bitcoin', level: 'landmark', label: { en: 'The first Bitcoin block', 'zh-CN': "比特币的第一个区块" } },
      { slug: 'hal-finney-transfer', topic: 'bitcoin', level: 'major', label: { en: 'Hal Finney receives 10 BTC', 'zh-CN': '哈尔·芬尼收到 10 枚比特币' } },
      { slug: 'bitcoin-pizza-day', topic: 'bitcoin', level: 'landmark', label: { en: 'Bitcoin Pizza Day', 'zh-CN': "比特币披萨日" } },
      { slug: 'first-halving', topic: 'bitcoin', level: 'major', label: { en: 'Bitcoin’s first halving', 'zh-CN': '比特币首次减半' } },
      { slug: 'fincen-guidance', topic: 'regulation', level: 'major', label: { en: 'FinCEN draws a line between users and exchanges', 'zh-CN': '美国 FinCEN 区分用户和兑换商' } },
      { slug: 'silk-road', topic: 'security', level: 'major', label: { en: 'US authorities seize Silk Road', 'zh-CN': '美国执法部门查封丝绸之路' } },
      { slug: 'ethereum-whitepaper', topic: 'ethereum', level: 'landmark', label: { en: 'Ethereum’s first whitepaper', 'zh-CN': '以太坊白皮书初稿' } },
      { slug: 'dogecoin', topic: 'culture', level: 'cultural', label: { en: 'Dogecoin turns a meme into money', 'zh-CN': '狗狗币把表情包变成货币' } },
      { slug: 'hodl', topic: 'culture', level: 'cultural', label: { en: 'A forum typo becomes HODL', 'zh-CN': '论坛笔误催生 HODL' } },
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
      { slug: 'mt-gox-collapse', topic: 'security', level: 'landmark', label: { en: 'Mt. Gox seeks court protection', 'zh-CN': 'Mt. Gox 申请民事再生' } },
      { slug: 'web3-vision', topic: 'culture', level: 'landmark', label: { en: 'Gavin Wood describes Web3', 'zh-CN': 'Gavin Wood 描绘 Web3' } },
      { slug: 'ether-sale', topic: 'ethereum', level: 'major', label: { en: 'The ether sale opens', 'zh-CN': '以太币预售启动' } },
      { slug: 'tether-launch', topic: 'stablecoins', level: 'landmark', label: { en: 'Tether launches its dollar token', 'zh-CN': 'Tether 推出美元代币' } },
      { slug: 'ethereum-mainnet-launch', topic: 'ethereum', level: 'landmark', label: { en: 'Ethereum goes live', 'zh-CN': "以太坊主网上线" } },
      { slug: 'erc-20', topic: 'ethereum', level: 'landmark', label: { en: 'ERC-20 gives tokens a common interface', 'zh-CN': 'ERC-20 统一代币接口' } },
      { slug: 'homestead', topic: 'ethereum', level: 'major', label: { en: 'Ethereum reaches Homestead', 'zh-CN': '以太坊进入家园阶段' } },
      { slug: 'the-dao-hack', topic: 'security', level: 'landmark', label: { en: 'The DAO hack', 'zh-CN': "The DAO 遭攻击" } },
      { slug: 'second-halving', topic: 'bitcoin', level: 'major', label: { en: 'Bitcoin’s second halving', 'zh-CN': '比特币第二次减半' } },
      { slug: 'ethereum-classic-fork', topic: 'ethereum', level: 'landmark', label: { en: 'The Ethereum Classic fork', 'zh-CN': "以太坊经典分叉" } },
      { slug: 'eip-155', topic: 'ethereum', level: 'major', label: { en: 'EIP-155 proposes chain IDs', 'zh-CN': 'EIP-155 提议引入链 ID' } },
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
      { slug: 'cryptopunks', topic: 'nfts', level: 'landmark', label: { en: 'CryptoPunks arrive on Ethereum', 'zh-CN': 'CryptoPunks 登陆以太坊' } },
      { slug: 'ico-boom', topic: 'regulation', level: 'landmark', label: { en: 'The ICO boom draws SEC scrutiny', 'zh-CN': 'ICO 热潮引来美国证监会关注' } },
      { slug: 'bitcoin-cash-fork', topic: 'bitcoin', level: 'landmark', label: { en: 'Bitcoin Cash splits from Bitcoin', 'zh-CN': '比特币现金分叉' } },
      { slug: 'segwit', topic: 'bitcoin', level: 'major', label: { en: 'Bitcoin activates SegWit', 'zh-CN': '比特币激活隔离见证' } },
      { slug: 'eip-712', topic: 'infrastructure', level: 'major', label: { en: 'EIP-712 proposes readable signing requests', 'zh-CN': 'EIP-712 提议让签名请求更易读' } },
      { slug: 'cme-futures', topic: 'institutions', level: 'major', label: { en: 'CME introduces Bitcoin futures', 'zh-CN': '芝商所推出比特币期货' } },
      { slug: 'cryptokitties-launch', topic: 'nfts', level: 'landmark', label: { en: 'CryptoKitties launches', 'zh-CN': "CryptoKitties 上线" } },
      { slug: 'makerdao-dai-launch', topic: 'stablecoins', level: 'landmark', label: { en: 'Dai launches', 'zh-CN': "Dai 上线" } },
      { slug: 'erc-721', topic: 'nfts', level: 'major', label: { en: 'ERC-721 defines unique tokens', 'zh-CN': 'ERC-721 定义非同质化代币' } },
      { slug: 'lightning-beta', topic: 'bitcoin', level: 'major', label: { en: 'Lightning Labs releases a mainnet beta', 'zh-CN': '闪电网络客户端推出主网测试版' } },
      { slug: 'erc-1155', topic: 'nfts', level: 'major', label: { en: 'ERC-1155 combines multiple token types', 'zh-CN': 'ERC-1155 让多种资产共用合约' } },
      { slug: 'erc-1271', topic: 'infrastructure', level: 'major', label: { en: 'ERC-1271 defines contract signatures', 'zh-CN': 'ERC-1271 规范合约签名验证' } },
      { slug: 'usdc-launch', topic: 'stablecoins', level: 'major', label: { en: 'Circle introduces USDC', 'zh-CN': 'Circle 推出 USDC' } },
      { slug: 'uniswap-launch', topic: 'defi', level: 'landmark', label: { en: 'Uniswap launches', 'zh-CN': "Uniswap 上线" } },
      { slug: 'unisocks', topic: 'culture', level: 'cultural', label: { en: 'Uniswap experiments with tokenized socks', 'zh-CN': 'Uniswap 尝试用代币兑换袜子' } },
      { slug: 'binance-hack', topic: 'security', level: 'major', label: { en: 'The 2019 Binance hack', 'zh-CN': "2019 年 Binance 遭攻击" } },
      { slug: 'libra', topic: 'stablecoins', level: 'major', label: { en: 'Facebook unveils plans for Libra and Calibra', 'zh-CN': 'Facebook 公布 Libra 和 Calibra 计划' } },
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
      { slug: 'solana-beta', topic: 'infrastructure', level: 'major', label: { en: 'Solana launches mainnet beta', 'zh-CN': 'Solana 主网测试版上线' } },
      { slug: 'erc-2612', topic: 'defi', level: 'major', label: { en: 'ERC-2612 proposes signed approvals', 'zh-CN': 'ERC-2612 提出签名授权' } },
      { slug: 'third-halving', topic: 'bitcoin', level: 'major', label: { en: 'Bitcoin’s third halving', 'zh-CN': '比特币第三次减半' } },
      { slug: 'defi-summer', topic: 'defi', level: 'landmark', label: { en: 'DeFi Summer', 'zh-CN': "DeFi 夏季" } },
      { slug: 'bank-custody', topic: 'institutions', level: 'major', label: { en: 'US national banks get crypto custody guidance', 'zh-CN': '美国货币监理署明确加密资产托管权限' } },
      { slug: 'microstrategy-bitcoin', topic: 'institutions', level: 'major', label: { en: 'MicroStrategy adopts Bitcoin as a treasury asset', 'zh-CN': 'MicroStrategy 将比特币纳入公司储备' } },
      { slug: 'uni-airdrop', topic: 'governance', level: 'cultural', label: { en: 'Uniswap rewards early users with UNI', 'zh-CN': 'Uniswap 向早期用户空投 UNI' } },
      { slug: 'erc-2981', topic: 'nfts', level: 'major', label: { en: 'ERC-2981 standardizes royalty information', 'zh-CN': 'ERC-2981 统一版税查询方式' } },
      { slug: 'staking-deposits', topic: 'ethereum', level: 'major', label: { en: 'Ethereum opens Beacon Chain deposits', 'zh-CN': '以太坊开放信标链质押存款' } },
      { slug: 'ethereum-beacon-chain-launch', topic: 'ethereum', level: 'major', label: { en: 'The Beacon Chain launches', 'zh-CN': "信标链上线" } },
      { slug: 'ripple-lawsuit', topic: 'regulation', level: 'major', label: { en: 'The SEC sues Ripple', 'zh-CN': '美国证监会起诉 Ripple' } },
      { slug: 'top-shot', topic: 'nfts', level: 'cultural', label: { en: 'NBA Top Shot brings highlights to collectors', 'zh-CN': 'NBA Top Shot 让比赛集锦成为藏品' } },
      { slug: 'nft-boom-beeple', topic: 'nfts', level: 'landmark', label: { en: 'Beeple and the NFT boom', 'zh-CN': "Beeple 与 NFT 热潮" } },
      { slug: 'coinbase-listing', topic: 'institutions', level: 'major', label: { en: 'Coinbase lists on Nasdaq', 'zh-CN': 'Coinbase 在纳斯达克上市' } },
      { slug: 'uniswap-v3', topic: 'defi', level: 'major', label: { en: 'Uniswap v3 concentrates liquidity', 'zh-CN': 'Uniswap v3 引入集中流动性' } },
      { slug: 'london', topic: 'ethereum', level: 'major', label: { en: 'London changes Ethereum fees', 'zh-CN': '伦敦升级改变以太坊手续费' } },
      { slug: 'el-salvador-bitcoin', topic: 'regulation', level: 'landmark', label: { en: 'El Salvador adopts Bitcoin as legal tender', 'zh-CN': '萨尔瓦多赋予比特币法偿地位' } },
      { slug: 'china-crypto-restrictions', topic: 'regulation', level: 'landmark', label: { en: 'China tightens restrictions on crypto trading', 'zh-CN': '中国收紧虚拟货币交易监管' } },
      { slug: 'erc-4337', topic: 'infrastructure', level: 'major', label: { en: 'ERC-4337 proposes account abstraction', 'zh-CN': 'ERC-4337 提出账户抽象方案' } },
      { slug: 'ens-snapshot', topic: 'governance', level: 'cultural', label: { en: 'ENS takes its governance snapshot', 'zh-CN': 'ENS 为治理代币空投拍摄快照' } },
      { slug: 'meta-rebrand', topic: 'culture', level: 'cultural', label: { en: 'Facebook renames its parent company Meta', 'zh-CN': 'Facebook 母公司更名为 Meta' } },
      { slug: 'taproot', topic: 'bitcoin', level: 'major', label: { en: 'Taproot activates on Bitcoin', 'zh-CN': '比特币启用 Taproot' } },
      { slug: 'constitutiondao', topic: 'governance', level: 'cultural', label: { en: 'ConstitutionDAO bids at Sotheby’s', 'zh-CN': 'ConstitutionDAO 参与苏富比竞拍' } },
      { slug: 'axie-economy', topic: 'nfts', level: 'cultural', label: { en: 'Axie Infinity adjusts its play-to-earn economy', 'zh-CN': 'Axie Infinity 调整边玩边赚经济机制' } },
      { slug: 'erc-4626', topic: 'defi', level: 'major', label: { en: 'ERC-4626 proposes a vault standard', 'zh-CN': 'ERC-4626 提出金库标准' } },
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
      { slug: 'ronin-bridge', topic: 'security', level: 'major', label: { en: 'The Ronin bridge loses funds', 'zh-CN': 'Ronin 跨链桥资产被盗' } },
      { slug: 'terra-luna-collapse', topic: 'security', level: 'landmark', label: { en: 'Terra collapses', 'zh-CN': "Terra 崩溃" } },
      { slug: 'celsius-freeze', topic: 'security', level: 'major', label: { en: 'Celsius freezes withdrawals', 'zh-CN': 'Celsius 暂停提现' } },
      { slug: 'erc-5192', topic: 'nfts', level: 'major', label: { en: 'ERC-5192 proposes soulbound tokens', 'zh-CN': 'ERC-5192 提出灵魂绑定代币标准' } },
      { slug: 'tornado-sanctions', topic: 'regulation', level: 'major', label: { en: 'US Treasury sanctions Tornado Cash', 'zh-CN': '美国财政部制裁 Tornado Cash' } },
      { slug: 'ethereum-merge', topic: 'ethereum', level: 'landmark', label: { en: 'Ethereum completes the Merge', 'zh-CN': "以太坊完成合并" } },
      { slug: 'ftx-collapse', topic: 'security', level: 'landmark', label: { en: 'FTX collapses', 'zh-CN': "FTX 倒闭" } },
      { slug: 'usdc-svb', topic: 'stablecoins', level: 'landmark', label: { en: 'USDC loses its dollar peg during the SVB failure', 'zh-CN': '硅谷银行倒闭引发 USDC 脱锚' } },
      { slug: 'shapella', topic: 'ethereum', level: 'major', label: { en: 'Ethereum enables staking withdrawals', 'zh-CN': '以太坊开放质押提款' } },
      { slug: 'mica', topic: 'regulation', level: 'major', label: { en: 'The EU’s MiCA regulation enters into force', 'zh-CN': '欧盟 MiCA 法规生效' } },
      { slug: 'pyusd', topic: 'stablecoins', level: 'major', label: { en: 'PayPal introduces PYUSD', 'zh-CN': 'PayPal 推出 PYUSD' } },
      { slug: 'base-mainnet', topic: 'infrastructure', level: 'major', label: { en: 'Base opens to the public', 'zh-CN': 'Base 向公众开放' } },
      { slug: 'binance-plea', topic: 'regulation', level: 'major', label: { en: 'Binance pleads guilty in the US', 'zh-CN': '币安在美国认罪' } },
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
      { slug: 'bitcoin-etf-approval', topic: 'institutions', level: 'landmark', label: { en: 'US spot Bitcoin ETFs are approved', 'zh-CN': "美国批准现货比特币 ETF" } },
      { slug: 'ethereum-dencun-upgrade', topic: 'ethereum', level: 'major', label: { en: 'Ethereum activates Dencun', 'zh-CN': "以太坊启用 Dencun 升级" } },
      { slug: 'buidl', topic: 'institutions', level: 'major', label: { en: 'BlackRock launches BUIDL on Ethereum', 'zh-CN': '贝莱德在以太坊推出 BUIDL' } },
      { slug: 'fourth-halving', topic: 'bitcoin', level: 'major', label: { en: 'Bitcoin’s fourth halving', 'zh-CN': '比特币第四次减半' } },
      { slug: 'hong-kong-etfs', topic: 'institutions', level: 'major', label: { en: 'Hong Kong lists spot Bitcoin and Ether ETFs', 'zh-CN': '香港上市现货比特币和以太币 ETF' } },
      { slug: 'ether-etp', topic: 'institutions', level: 'major', label: { en: 'SEC approves exchange rules for spot Ether funds', 'zh-CN': '美国证监会批准现货以太币基金上市规则' } },
      { slug: 'uniswap-v4', topic: 'defi', level: 'major', label: { en: 'Uniswap v4 lets pools customize swaps', 'zh-CN': 'Uniswap v4 允许流动性池自定义交易规则' } },
      { slug: 'bybit-theft', topic: 'security', level: 'major', label: { en: 'Bybit loses about $1.5 billion', 'zh-CN': 'Bybit 遭窃约 15 亿美元' } },
      { slug: 'bitcoin-reserve', topic: 'institutions', level: 'major', label: { en: 'US establishes a Strategic Bitcoin Reserve', 'zh-CN': '美国设立战略比特币储备' } },
      { slug: 'tornado-delisting', topic: 'regulation', level: 'major', label: { en: 'Treasury removes Tornado Cash sanctions', 'zh-CN': '美国财政部解除对 Tornado Cash 的制裁' } },
      { slug: 'ethereum-pectra-upgrade', topic: 'ethereum', level: 'major', label: { en: 'Ethereum activates Pectra', 'zh-CN': "以太坊启用 Pectra 升级" } },
      { slug: 'stablecoin-legislation', topic: 'regulation', level: 'landmark', label: { en: 'The U.S. signs the GENIUS Act into law', 'zh-CN': "美国签署《GENIUS 法案》" } },
      { slug: 'ethereum-fusaka-upgrade', topic: 'ethereum', level: 'major', label: { en: 'Ethereum activates Fusaka', 'zh-CN': "以太坊启用 Fusaka 升级" } },
    ],
  },
  {
    years: '2026',
    title: {
      en: 'Blockchains become part of financial infrastructure',
      'zh-CN': "区块链成为金融基础设施的一部分",
    },
    summary: {
      en: 'Hong Kong licensed its first stablecoin issuers, and the EU reached its final MiCA transition deadline. DTCC launched a tokenization service for select securities, and Solana upgraded its consensus mechanism. Three exchange hacks exposed different risks. Attackers breached wallet systems at Bitget and Binance, while a deposit processing flaw at Coinbase exposed the company’s own funds.',
      'zh-CN': "香港发出首批稳定币发行人牌照，欧盟 MiCA 最终过渡期届满。DTCC 为部分证券推出代币化服务，Solana 升级了共识机制。三起交易所失窃事件暴露出不同的风险。Bitget 和币安的钱包系统遭到入侵，Coinbase 则因充值处理流程存在漏洞而损失了自有资金。",
    },
    milestones: [
      { slug: 'bitcoin-20-million', topic: 'bitcoin', level: 'major', label: { en: 'Bitcoin reaches 20 million BTC in scheduled issuance', 'zh-CN': '比特币按发行计划累计达到 2,000 万枚' } },
      { slug: 'sec-cftc-crypto-interpretation', topic: 'regulation', level: 'major', label: { en: 'U.S. regulators clarify how securities laws apply to crypto', 'zh-CN': "美国监管机构明确证券法如何适用于加密资产" } },
      { slug: 'aave-v4', topic: 'defi', level: 'major', label: { en: 'Aave v4 launches shared lending pools on Ethereum', 'zh-CN': 'Aave v4 在以太坊推出共享借贷资金池' } },
      { slug: 'drift-exploit', topic: 'security', level: 'major', label: { en: 'Drift users lose funds in an April attack', 'zh-CN': 'Drift 遭攻击，用户资金受损' } },
      { slug: 'hong-kong-first-stablecoin-licenses', topic: 'regulation', level: 'major', label: { en: 'Hong Kong grants its first stablecoin issuer licences', 'zh-CN': "香港发放首批稳定币发行牌照" } },
      { slug: 'mica-transition-ends', topic: 'regulation', level: 'major', label: { en: 'The EU’s final MiCA transition period ends', 'zh-CN': "欧盟 MiCA 最终过渡期结束" } },
      { slug: 'x402-foundation-launch', topic: 'infrastructure', level: 'major', label: { en: 'The x402 Foundation begins operations', 'zh-CN': "x402 基金会开始运作" } },
      { slug: 'circle-arc-mainnet', topic: 'stablecoins', level: 'major', label: { en: 'Circle launches Arc mainnet', 'zh-CN': "Circle 推出 Arc 主网" } },
      { slug: 'eurosystem-pontes', topic: 'institutions', level: 'major', label: { en: 'The Eurosystem launches Pontes for tokenized markets', 'zh-CN': '欧元体系推出代币化资产结算服务 Pontes' } },
      { slug: 'bitget-wallet-breach', topic: 'security', level: 'major', label: { en: 'Attackers steal $387 million from Bitget wallets', 'zh-CN': 'Bitget 钱包被盗约 3.87 亿美元' } },
      { slug: 'uk-crypto-applications', topic: 'regulation', level: 'major', label: { en: 'The UK opens applications for crypto authorization', 'zh-CN': '英国开始受理加密资产业务授权申请' } },
      { slug: 'solana-alpenglow', topic: 'infrastructure', level: 'major', label: { en: 'Solana activates Alpenglow', 'zh-CN': "Solana 启用 Alpenglow" } },
      { slug: 'occ-genius-act-final-rule', topic: 'regulation', level: 'major', label: { en: 'The OCC finalizes its GENIUS Act rule', 'zh-CN': "美国货币监理署敲定《GENIUS 法案》实施规则" } },
      { slug: 'hsbc-redcoin', topic: 'stablecoins', level: 'major', label: { en: 'HSBC brings a Hong Kong dollar stablecoin to PayMe', 'zh-CN': '汇丰在 PayMe 推出港元稳定币 RedCoin' } },
      { slug: 'dtcc-tokenization-launch', topic: 'institutions', level: 'major', label: { en: 'DTCC launches its tokenization service', 'zh-CN': "DTCC 推出代币化服务" } },
      { slug: 'binance-custody-theft', topic: 'security', level: 'major', label: { en: 'The 2026 Binance hack', 'zh-CN': "2026 年 Binance 遭攻击" } },
      { slug: 'solana-mainnet', topic: 'infrastructure', level: 'major', label: { en: 'Solana drops the Mainnet Beta label', 'zh-CN': 'Solana 主网结束 Beta 阶段' } },
      { slug: 'stellar-bell-protocol-30', topic: 'infrastructure', level: 'major', label: { en: 'Stellar activates the Bell upgrade', 'zh-CN': "Stellar 启用 Bell 升级" } },
      { slug: 'hong-kong-cmu', topic: 'institutions', level: 'major', label: { en: 'Hong Kong launches a digital platform for debt securities', 'zh-CN': '香港推出债务证券数字资产平台' } },
      { slug: 'ethereum-glamsterdam-hoodi-plan', topic: 'ethereum', level: 'major', label: { en: 'Ethereum announces its next Glamsterdam testnet step', 'zh-CN': "以太坊公布 Glamsterdam 测试网的下一步计划" } },
      { slug: 'malaysia-first-spot-bitcoin-etf', topic: 'institutions', level: 'major', label: { en: 'Malaysia lists its first spot Bitcoin ETF', 'zh-CN': "马来西亚上市首只现货比特币 ETF" } },
      { slug: 'uk-sandbox-stablecoins', topic: 'stablecoins', level: 'major', label: { en: 'UK securities sandbox allows USDC and EURC case by case', 'zh-CN': '英国数字证券沙盒允许逐案审批使用 USDC 和 EURC 结算' } },
      { slug: 'coinbase-deposit-exploit', topic: 'security', level: 'major', label: { en: 'An attacker steals Coinbase funds through a deposit flaw', 'zh-CN': 'Coinbase 自有资金因充值漏洞被盗' } },
    ],
  },
]
