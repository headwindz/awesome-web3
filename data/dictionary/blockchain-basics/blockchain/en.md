---
term: "Blockchain"
topic: "blockchain-basics"
definition: "A shared ledger whose blocks link to earlier blocks using cryptographic hashes."
---

A block header commits to the previous block. Changing an old transaction changes that block’s fingerprint and breaks the links from its successors. Nodes separately check which histories are valid and which valid history to follow.

A new [block](../block/en.md) includes a reference to earlier history. Changing an earlier block changes what later blocks reference, so the network's consensus rules determine which history participants accept. A chain can agree that a transaction was recorded without proving that an offchain statement attached to it was true.

## How independent nodes reach the same state

Imagine two payments that try to spend the same Bitcoin output. Each can make sense on its own, but the second payment becomes invalid in any history that already includes the first. Nodes start from shared rules, verify blocks independently, and apply transactions in the order those blocks record. That gives a new node a way to derive which outputs are currently spendable.

## A ledger records what its rules can check

A blockchain can establish that a particular key authorized a transfer and that the network accepted it. A claim about a shipment or house title needs evidence from outside the ledger. Even when a contract records that claim permanently, its accuracy depends on the party or system that supplied it.

## Following a payment through the ledger

Suppose Priya sends 2 coins to Lee. A node checks the rules for spending those coins, and a block producer can include the valid transfer in a block. Other nodes can verify the block and update their records. Each block references its predecessor by hash, so changing an older record changes the hashes that connect later blocks.

## How it works

1. **Sign a transfer**: A wallet creates a transaction and signs it to authorize the spend.
2. **Include it in a block**: A producer puts the transfer in a candidate block that refers to its parent.
3. **Verify and follow the chain**: Nodes validate the block and use consensus rules to decide whether to extend it.

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
