import type { Demonstration } from './lesson-types'

type QuizDefinition = {
  id: string
  chapter: number
  correct: readonly number[]
}

export type LessonDefinition = QuizDefinition & {
  resources: readonly string[]
  demo: Pick<Demonstration, 'kind' | 'control'>
}

export const lessonOrder = [
  {
    id: 'why-web3',
    chapter: 0,
    resources: ['web3', 'mit'],
    demo: { kind: 'ledger' },
    correct: [0, 2, 1],
  },
  {
    id: 'shared-ledger',
    chapter: 0,
    resources: ['bitcoin', 'nodes', 'mit'],
    demo: { kind: 'chain' },
    correct: [0, 2, 1],
  },
  {
    id: 'hashes-signatures',
    chapter: 0,
    resources: ['accounts', 'permit', 'bitcoin'],
    demo: { kind: 'document', control: 'hash' },
    correct: [0, 1, 2],
  },
  {
    id: 'decentralization',
    chapter: 0,
    resources: ['nodes', 'governance', 'web3'],
    demo: { kind: 'dependencies' },
    correct: [2, 1, 0],
  },
  {
    id: 'wallet-lesson',
    chapter: 1,
    correct: [1, 2, 0, 1, 2],
  },
  {
    id: 'accounts-recovery',
    chapter: 1,
    resources: ['accounts', 'hub'],
    demo: { kind: 'identity' },
    correct: [0, 1, 1],
  },
  {
    id: 'custody-exchanges',
    chapter: 1,
    resources: ['accounts', 'web3', 'mit'],
    demo: { kind: 'ledger' },
    correct: [2, 0, 1],
  },
  {
    id: 'approvals-phishing',
    chapter: 1,
    resources: ['erc20', 'permit', 'security'],
    demo: { kind: 'document' },
    correct: [1, 2, 1],
  },
  {
    id: 'sign-broadcast',
    chapter: 2,
    resources: ['tx', 'accounts'],
    demo: { kind: 'execution' },
    correct: [1, 1, 0],
  },
  {
    id: 'fees-gas',
    chapter: 2,
    resources: ['gas', 'tx'],
    demo: { kind: 'allocation', control: 'gas' },
    correct: [0, 1, 1],
  },
  {
    id: 'settlement',
    chapter: 2,
    resources: ['tx', 'pos', 'bitcoin', 'optimistic'],
    demo: { kind: 'chain' },
    correct: [1, 2, 2],
  },
  {
    id: 'block-explorer',
    chapter: 2,
    resources: ['tx', 'erc20', 'nodes'],
    demo: { kind: 'document' },
    correct: [0, 0, 0],
  },
  {
    id: 'double-spend',
    chapter: 3,
    resources: ['consensus', 'bitcoin', 'mit'],
    demo: { kind: 'network' },
    correct: [0, 1, 1],
  },
  {
    id: 'proof-of-work',
    chapter: 3,
    resources: ['bitcoin', 'consensus', 'mit'],
    demo: { kind: 'chain' },
    correct: [2, 2, 1],
  },
  {
    id: 'proof-of-stake',
    chapter: 3,
    resources: ['pos', 'consensus', 'hub'],
    demo: { kind: 'network' },
    correct: [1, 0, 0],
  },
  {
    id: 'forks-governance',
    chapter: 3,
    resources: ['governance', 'consensus', 'nodes'],
    demo: { kind: 'chain' },
    correct: [1, 2, 2],
  },
  {
    id: 'smart-contracts',
    chapter: 4,
    resources: ['contract', 'security', 'gas'],
    demo: { kind: 'execution' },
    correct: [1, 1, 0],
  },
  {
    id: 'coins-tokens',
    chapter: 4,
    resources: ['erc20', 'accounts', 'bridges'],
    demo: { kind: 'ledger' },
    correct: [0, 0, 2],
  },
  {
    id: 'nfts',
    chapter: 4,
    resources: ['erc721', 'ipfs', 'pinning'],
    demo: { kind: 'identity' },
    correct: [0, 0, 0],
  },
  {
    id: 'oracles',
    chapter: 4,
    resources: ['oracle', 'security', 'aave'],
    demo: { kind: 'dependencies' },
    correct: [0, 1, 0],
  },
  {
    id: 'stablecoins',
    chapter: 5,
    resources: ['stable', 'bridges', 'mit'],
    demo: { kind: 'bridge' },
    correct: [2, 0, 1],
  },
  {
    id: 'swaps-pools',
    chapter: 5,
    resources: ['uniswap', 'mev', 'hub'],
    demo: { kind: 'pool', control: 'swap' },
    correct: [1, 2, 2],
  },
  {
    id: 'lending-collateral',
    chapter: 5,
    resources: ['aave', 'oracle', 'security'],
    demo: { kind: 'collateral', control: 'collateral' },
    correct: [2, 2, 0],
  },
  {
    id: 'yield-sources',
    chapter: 5,
    resources: ['aave', 'uniswap', 'pos', 'mit'],
    demo: { kind: 'allocation' },
    correct: [0, 0, 2],
  },
  {
    id: 'blockspace',
    chapter: 6,
    resources: ['scaling', 'nodes', 'availability'],
    demo: { kind: 'allocation' },
    correct: [2, 2, 0],
  },
  {
    id: 'rollups',
    chapter: 6,
    resources: ['optimistic', 'validity', 'availability'],
    demo: { kind: 'bridge' },
    correct: [2, 0, 1],
  },
  {
    id: 'bridges',
    chapter: 6,
    resources: ['bridges', 'optimistic', 'availability'],
    demo: { kind: 'bridge' },
    correct: [0, 0, 1],
  },
  {
    id: 'interoperability',
    chapter: 6,
    resources: ['bridges', 'availability', 'security'],
    demo: { kind: 'dependencies' },
    correct: [2, 0, 2],
  },
  {
    id: 'daos',
    chapter: 7,
    resources: ['governance', 'contract', 'security'],
    demo: { kind: 'network', control: 'vote' },
    correct: [2, 2, 0],
  },
  {
    id: 'identity-storage',
    chapter: 7,
    resources: ['credentials', 'ipfs', 'pinning', 'privacy'],
    demo: { kind: 'identity' },
    correct: [1, 0, 1],
  },
  {
    id: 'privacy-mev',
    chapter: 7,
    resources: ['mev', 'privacy', 'uniswap'],
    demo: { kind: 'order' },
    correct: [0, 0, 0],
  },
  {
    id: 'evaluate-claims',
    chapter: 7,
    resources: ['security', 'bridges', 'oracle', 'mit'],
    demo: { kind: 'dependencies' },
    correct: [0, 2, 1],
  },
] satisfies (LessonDefinition | (QuizDefinition & { id: 'wallet-lesson' }))[]
