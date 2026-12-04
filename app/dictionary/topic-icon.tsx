import { Blocks, Coins, FileCode2, Landmark, Network, ShieldCheck, Smile, Vote, Wallet } from 'lucide-react'
import { DictionaryTopic } from './topic'

const topicIcons = {
  [DictionaryTopic.BlockchainBasics]: Blocks,
  [DictionaryTopic.WalletsTransactions]: Wallet,
  [DictionaryTopic.SmartContracts]: FileCode2,
  [DictionaryTopic.NetworksScaling]: Network,
  [DictionaryTopic.TokensNfts]: Coins,
  [DictionaryTopic.DeFi]: Landmark,
  [DictionaryTopic.Governance]: Vote,
  [DictionaryTopic.Security]: ShieldCheck,
  [DictionaryTopic.CryptoCulture]: Smile,
} satisfies Record<DictionaryTopic, typeof Blocks>

export function TopicIcon({ topic }: { topic: DictionaryTopic }) {
  const Icon = topicIcons[topic]
  return <Icon aria-hidden="true" className="size-[1em] shrink-0 text-primary" />
}
