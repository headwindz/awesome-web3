---
term: "Consensus Mechanism"
topic: "blockchain-basics"
definition: "The process by which nodes in a blockchain network agree on the current state of the ledger. Common mechanisms include Proof of Work (PoW), Proof of Stake (PoS), and Delegated Proof of Stake (DPoS)."
---

When two valid blocks propose different histories, a fork-choice rule tells a node which branch to follow. A separate validity check rejects a block that breaks the transaction rules even if many peers pass it along.

When two valid blocks arrive at similar times, participants may temporarily see different histories. The consensus mechanism defines how they converge and when a choice becomes [final](../finality/en.md). The rules can use resource expenditure, stake, or other forms of participation.

## From competing blocks to a shared history

Two nodes might each see a different valid block first. Both can check the transactions against the same prior state and still disagree about which payment happened first. Fork choice lets each node revise its view as it receives new blocks or votes. Some protocols add explicit finalization so a recent head can change while an older checkpoint remains stable.

## Where the protocol gets its voting weight

A public chain needs a way to account for participants without assuming that one network identity corresponds to one person. Bitcoin weights candidate histories by accumulated work. Proof-of-stake systems assign a role to locked stake under their own voting rules. The assumptions behind that weight determine what it costs to influence the accepted history.

## Choosing between competing blocks

Suppose two valid blocks both reference the same parent. Nodes need rules for which branch to extend and when to treat a result as settled. The consensus design supplies those rules. Checking that both blocks contain valid transactions is one step. Deciding which history to follow is another.

## Further reading

- [Ethereum consensus mechanisms](https://ethereum.org/developers/docs/consensus-mechanisms/)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
