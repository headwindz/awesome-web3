import glossary from '@/data/glossary.json'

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

type GlossaryEntry = {
  term: string
  topic: (typeof topics)[number]['id']
  definition: string
  detail: string
  sources: { title: string; url: string }[]
  related?: string[]
  aliases?: string[]
  flow?: { label: string; description: string }[]
}

export const glossaryTerms = (glossary as GlossaryEntry[]).map((entry) => ({
  ...entry,
  aliases: entry.aliases ?? [],
  related: entry.related ?? [],
  slug: entry.term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
})).sort((a, b) => a.term.localeCompare(b.term))

export const glossaryTopics = topics.map((topic) => ({
  ...topic,
  terms: glossaryTerms.filter((term) => term.topic === topic.id),
}))

export type GlossaryTerm = Pick<(typeof glossaryTerms)[number], 'term' | 'topic' | 'slug' | 'definition' | 'aliases'>

export type GlossaryIndexTopic = {
  id: GlossaryTerm['topic']
  title: string
  terms: GlossaryTerm[]
}
