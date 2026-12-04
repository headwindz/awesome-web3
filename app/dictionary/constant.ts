import dictionary from '@/data/dictionary.json'

const topics = [
  { id: 'blockchain-basics', title: 'Blockchain Basics' },
  { id: 'wallets-transactions', title: 'Wallets & Transactions' },
  { id: 'smart-contracts', title: 'Smart Contracts' },
  { id: 'networks-scaling', title: 'Networks & Scaling' },
  { id: 'tokens-nfts', title: 'Tokens & NFTs' },
  { id: 'defi', title: 'DeFi' },
  { id: 'governance', title: 'Governance' },
  { id: 'security', title: 'Security' },
  { id: 'crypto-culture', title: 'Crypto Culture' },
] as const

type DictionaryEntry = {
  term: string
  topic: (typeof topics)[number]['id']
  definition: string
  explanation: string[]
  sources: { title: string; url: string }[]
  aliases?: string[]
  flow?: { label: string; description: string }[]
}

export const dictionaryTerms = (dictionary as DictionaryEntry[]).map((entry) => ({
  ...entry,
  aliases: entry.aliases ?? [],
  slug: entry.term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
})).sort((a, b) => a.term.localeCompare(b.term))

export const dictionaryTopics = topics.map((topic) => ({
  ...topic,
  terms: dictionaryTerms.filter((term) => term.topic === topic.id),
}))

export type DictionaryTerm = Pick<(typeof dictionaryTerms)[number], 'term' | 'topic' | 'slug' | 'definition' | 'aliases'>

export type DictionaryIndexTopic = {
  id: DictionaryTerm['topic']
  title: string
  terms: DictionaryTerm[]
}
