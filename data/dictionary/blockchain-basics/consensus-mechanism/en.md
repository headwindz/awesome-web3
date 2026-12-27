---
term: "Consensus Mechanism"
topic: "blockchain-basics"
definition: "A consensus mechanism gives independent nodes rules for agreeing on transaction order and resolving competing versions of the ledger."
---

Two individually valid payments spend the same coin. Different computers hear about them in different orders. Checking each signature alone cannot tell everyone which payment to record.

When two valid blocks arrive at similar times, participants may temporarily see different histories. The consensus mechanism defines how they converge and when a choice becomes [final](../finality/en.md). The rules can use resource expenditure, stake, or other forms of participation.

<VoteOverlap />

## From competing blocks to a shared history

Two nodes might each see a different valid block first. Both can check the transactions against the same prior state and still disagree about which payment happened first. Fork choice lets each node revise its view as it receives new blocks or votes. Some protocols add explicit finalization so a recent head can change while an older checkpoint remains stable.

## Where the protocol gets its voting weight

A public chain needs a way to account for participants without assuming that one network identity corresponds to one person. Bitcoin weights candidate histories by accumulated work. Proof-of-stake systems assign a role to locked stake under their own voting rules. The assumptions behind that weight determine what it costs to influence the accepted history.

## Choosing between competing blocks

Suppose two valid blocks both reference the same parent. Nodes need rules for which branch to extend and when to treat a result as settled. The consensus design supplies those rules. Checking that both blocks contain valid transactions is one step. Deciding which history to follow is another.

## When two dashboards disagree

Two services can report the same latest height while crediting different payments. Compare their tip hashes and then the last block they share. If subsequent blocks build on just one branch, both services can apply the network’s selection rule and recalculate balances from the common ancestor.

## Further reading

- [Ethereum consensus mechanisms](https://ethereum.org/developers/docs/consensus-mechanisms/)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
