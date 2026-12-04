import { Blocks, Coins, FileCode2, Landmark, Network, ShieldCheck, Smile, Vote, Wallet } from 'lucide-react'
import type { DictionaryIndexTopic } from './constant'

const topicIcons = {
  'blockchain-basics': Blocks,
  'wallets-transactions': Wallet,
  'smart-contracts': FileCode2,
  'networks-scaling': Network,
  'tokens-nfts': Coins,
  defi: Landmark,
  governance: Vote,
  security: ShieldCheck,
  'crypto-culture': Smile,
} satisfies Record<DictionaryIndexTopic['id'], typeof Blocks>

export function TopicIcon({ topic }: { topic: DictionaryIndexTopic['id'] }) {
  const Icon = topicIcons[topic]
  return <Icon aria-hidden="true" className="size-[1em] shrink-0 text-primary" />
}
