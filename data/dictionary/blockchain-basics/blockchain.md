---
term: "Blockchain"
topic: "blockchain-basics"
definition: "A shared ledger whose blocks link to earlier blocks using cryptographic hashes."
---

A block header commits to the previous block. Changing an old transaction changes that block’s fingerprint and breaks the links from its successors. Nodes separately check which histories are valid and which valid history to follow.

A new [block](./block.md) includes a reference to earlier history. Changing an earlier block changes what later blocks reference, so the network's consensus rules determine which history participants accept. A chain can agree that a transaction was recorded without proving that an offchain statement attached to it was true.

## How independent nodes reach the same state

Imagine two payments that try to spend the same Bitcoin output. Each can make sense on its own, but the second payment becomes invalid in any history that already includes the first. Nodes start from shared rules, verify blocks independently, and apply transactions in the order those blocks record. That gives a new node a way to derive which outputs are currently spendable.

## A ledger records what its rules can check

A blockchain can establish that a particular key authorized a transfer and that the network accepted it. A claim about a shipment or house title needs evidence from outside the ledger. Even when a contract records that claim permanently, its accuracy depends on the party or system that supplied it.

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
