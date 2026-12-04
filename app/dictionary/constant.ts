import dictionary from '@/data/dictionary.json'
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

export const dictionaryTerms = dictionary.map((entry) => {
  const topic = topicIds.find((id) => id === entry.topic)
  if (!topic) throw new Error(`Unknown dictionary topic "${entry.topic}" for "${entry.term}"`)

  return {
    ...entry,
    topic,
    aliases: entry.aliases ?? [],
    slug: entry.term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  }
}).sort((a, b) => a.term.localeCompare(b.term))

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
