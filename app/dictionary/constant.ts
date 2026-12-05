import { loadDictionary } from '@/lib/dictionary'
import { DictionaryTopic } from './topic'

const topicTitles = {
  [DictionaryTopic.BlockchainBasics]: 'Blockchain Basics',
  [DictionaryTopic.WalletsTransactions]: 'Wallets & Transactions',
  [DictionaryTopic.SmartContracts]: 'Smart Contracts',
  [DictionaryTopic.NetworksScaling]: 'Networks & Scaling',
  [DictionaryTopic.TokensNfts]: 'Tokens & NFTs',
  [DictionaryTopic.DeFi]: 'DeFi',
  [DictionaryTopic.Governance]: 'Governance',
  [DictionaryTopic.Security]: 'Security',
  [DictionaryTopic.CryptoCulture]: 'Crypto Culture',
} satisfies Record<DictionaryTopic, string>

const topicIds = Object.values(DictionaryTopic)

export const dictionaryTerms = loadDictionary()

export const dictionaryTopics = topicIds.map((id) => ({
  id,
  title: topicTitles[id],
  terms: dictionaryTerms.filter((term) => term.topic === id),
}))

export type DictionaryTerm = Pick<(typeof dictionaryTerms)[number], 'term' | 'topic' | 'slug' | 'definition' | 'aliases'>

export type DictionaryIndexTopic = {
  id: DictionaryTopic
  title: string
  terms: DictionaryTerm[]
}
