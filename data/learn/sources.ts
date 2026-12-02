export const sources: Record<
  string,
  { title: string; url: string; description: string; format: string }
> = {
  bitcoin: {
    title: 'Bitcoin whitepaper',
    url: 'https://bitcoin.org/bitcoin.pdf',
    description:
      'Primary paper. Focus on transactions, timestamping, and proof of work. The Bitcoin model differs from Ethereum.',
    format: 'Paper',
  },
  web3: {
    title: 'Ethereum: What is Web3?',
    url: 'https://ethereum.org/web3/',
    description:
      'Beginner reading on access, ownership, and limitations. An Ethereum ecosystem perspective.',
    format: 'Reading',
  },
  nodes: {
    title: 'Ethereum nodes and clients',
    url: 'https://ethereum.org/developers/docs/nodes-and-clients/',
    description:
      'Optional technical depth on independent validation and the roles of clients.',
    format: 'Documentation',
  },
  accounts: {
    title: 'Ethereum accounts',
    url: 'https://ethereum.org/developers/docs/accounts/',
    description:
      'Distinguish account state, signing keys, and contract accounts.',
    format: 'Documentation',
  },
  tx: {
    title: 'Ethereum transactions',
    url: 'https://ethereum.org/developers/docs/transactions/',
    description:
      'Inspect fields, transaction lifecycle, and execution. No code exercise required.',
    format: 'Documentation',
  },
  gas: {
    title: 'Ethereum gas and fees',
    url: 'https://ethereum.org/developers/docs/gas/',
    description: 'Review gas units, fee caps, base fees, and priority fees.',
    format: 'Documentation',
  },
  consensus: {
    title: 'Consensus mechanisms',
    url: 'https://ethereum.org/developers/docs/consensus-mechanisms/',
    description: 'Compare agreement rules with execution validity.',
    format: 'Documentation',
  },
  pos: {
    title: 'Ethereum proof of stake',
    url: 'https://ethereum.org/developers/docs/consensus-mechanisms/pos/',
    description: 'Explore validators, attestations, checkpoints, and finality.',
    format: 'Documentation',
  },
  governance: {
    title: 'Ethereum governance',
    url: 'https://ethereum.org/governance/',
    description:
      'How protocol change is coordinated outside a simple token vote.',
    format: 'Reading',
  },
  contract: {
    title: 'Introduction to smart contracts',
    url: 'https://ethereum.org/developers/docs/smart-contracts/',
    description:
      'Review deterministic rules, state, and contract interactions.',
    format: 'Documentation',
  },
  security: {
    title: 'Smart contract security',
    url: 'https://ethereum.org/developers/docs/smart-contracts/security/',
    description:
      'Deeper reading on security assumptions. An audit is evidence, not a guarantee.',
    format: 'Documentation',
  },
  erc20: {
    title: 'ERC-20 token standard',
    url: 'https://eips.ethereum.org/EIPS/eip-20',
    description:
      'Primary standard. Read the descriptions of balances, transfers, and allowances.',
    format: 'Standard',
  },
  erc721: {
    title: 'ERC-721 NFT standard',
    url: 'https://eips.ethereum.org/EIPS/eip-721',
    description:
      'Primary standard for identifiable tokens. It does not define copyright or hosting promises.',
    format: 'Standard',
  },
  permit: {
    title: 'ERC-2612 signed approvals',
    url: 'https://eips.ethereum.org/EIPS/eip-2612',
    description: 'Optional depth on permit, deadline, domain, and nonce.',
    format: 'Standard',
  },
  oracle: {
    title: 'Ethereum oracles',
    url: 'https://ethereum.org/developers/docs/oracles/',
    description:
      'How outside data reaches deterministic contracts and adds dependencies.',
    format: 'Documentation',
  },
  stable: {
    title: 'Stablecoins explained',
    url: 'https://ethereum.org/stablecoins/',
    description:
      'Compare backing mechanisms and the assumptions behind a price target.',
    format: 'Reading',
  },
  uniswap: {
    title: 'How Uniswap works',
    url: 'https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works',
    description:
      'Primary protocol explanation. Our pool example uses a simple constant-product model, not concentrated liquidity.',
    format: 'Documentation',
  },
  aave: {
    title: 'Aave: borrowing and liquidations',
    url: 'https://aave.com/faq',
    description:
      'Read the health-factor definition. Actual thresholds and liquidation rules depend on the market.',
    format: 'Documentation',
  },
  scaling: {
    title: 'Ethereum scaling',
    url: 'https://ethereum.org/developers/docs/scaling/',
    description:
      'Compare moving execution with increasing base-layer capacity.',
    format: 'Documentation',
  },
  optimistic: {
    title: 'Optimistic rollups',
    url: 'https://ethereum.org/developers/docs/scaling/optimistic-rollups/',
    description: 'Review batches, challenges, and withdrawal assumptions.',
    format: 'Documentation',
  },
  validity: {
    title: 'Zero-knowledge rollups',
    url: 'https://ethereum.org/developers/docs/scaling/zk-rollups/',
    description:
      'Review validity proofs and state reconstruction. Validity does not automatically mean privacy.',
    format: 'Documentation',
  },
  bridges: {
    title: 'Blockchain bridges',
    url: 'https://ethereum.org/developers/docs/bridges/',
    description:
      'Compare bridge designs, custody, validation, and failure modes.',
    format: 'Documentation',
  },
  availability: {
    title: 'Data availability',
    url: 'https://ethereum.org/developers/docs/data-availability/',
    description:
      'Why a commitment is insufficient if participants cannot obtain the underlying data.',
    format: 'Documentation',
  },
  ipfs: {
    title: 'What is IPFS?',
    url: 'https://docs.ipfs.tech/concepts/what-is-ipfs/',
    description:
      'Primary introduction to content addressing and peer-to-peer retrieval.',
    format: 'Reading',
  },
  pinning: {
    title: 'IPFS pinning',
    url: 'https://docs.ipfs.tech/how-to/pin-files/',
    description:
      'Understand retention responsibilities behind a content identifier.',
    format: 'Documentation',
  },
  credentials: {
    title: 'W3C Verifiable Credentials 2.0',
    url: 'https://www.w3.org/TR/vc-data-model-2.0/',
    description:
      'Primary standard. Focus on issuer, holder, verifier, and trust.',
    format: 'Standard',
  },
  privacy: {
    title: 'Why digital privacy matters',
    url: 'https://ethereum.org/privacy/',
    description: 'Consider metadata, public records, and selective disclosure.',
    format: 'Reading',
  },
  mev: {
    title: 'Maximal extractable value',
    url: 'https://ethereum.org/developers/docs/mev/',
    description:
      'Explore ordering, arbitrage, liquidations, and sandwich attacks.',
    format: 'Documentation',
  },
  mit: {
    title: 'MIT: Blockchain and Money',
    url: 'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/',
    description:
      'Optional full lecture course from 2018. Use for money, ledgers, and tradeoffs; its protocol and market details are historical.',
    format: 'Video course',
  },
  hub: {
    title: 'Ethereum learning hub',
    url: 'https://ethereum.org/learn/',
    description:
      'Optional guided readings and learning resources. Choose the topic you want to revisit.',
    format: 'Learning path',
  },
}
