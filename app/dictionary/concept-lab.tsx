'use client'
import { Sequence, Sidechain, ExitLab, Work, Coin, Claim } from './chain-labs'
import { useState, type ComponentType } from 'react'
import { labTitles, type LabName } from './lab-titles'
import { DemoFrame, type LabProps } from './lab-ui'
import { Network, Access, Custody, Signer, Restore } from './ledger-labs'
import { Verify, Parents, Decode, ProxyLab, Receipt } from './protocol-labs'
import { Gallery, Inventory, Forest, Resolve, Accounts, Units } from './asset-labs'
import { Votes, Authority, BlobLab, Ticket, Pda } from './evidence-labs'

const labs: Record<LabName, ComponentType<LabProps>> = {
  Network,
  Sequence,
  Sidechain,
  ExitLab,
  Work,
  Coin,
  Claim,
  Avax: (props) => <Coin {...props} avax />,
  Coffee: (props) => <Claim {...props} coffee />,
  WalletView: (props) => <Access {...props} kind="wallet" />,
  LoanView: (props) => <Access {...props} kind="loan" />,
  GameView: (props) => <Access {...props} kind="game" />,
  VoteView: (props) => <Access {...props} kind="vote" />,
  Custody,
  Signer,
  Restore,
  Verify,
  Digest: (props) => <Verify {...props} hash />,
  Parents,
  Decode,
  ProxyLab,
  Receipt,
  Gallery,
  Inventory,
  Forest,
  Resolve,
  Accounts,
  Units,
  Votes,
  Authority,
  BlobLab,
  Ticket,
  Pda,
}
export default function ConceptLab({ name, zh }: { name: LabName; zh: boolean }) {
  const [revision, set] = useState(0)
  const Lab = labs[name]
  const t: LabProps['t'] = (en, cn) => (zh ? cn : en)
  return (
    <DemoFrame
      title={labTitles[name][zh ? 1 : 0]}
      reset={t('Reset', '重置')}
      onReset={() => set(revision + 1)}
    >
      <Lab key={revision} t={t} />
    </DemoFrame>
  )
}
