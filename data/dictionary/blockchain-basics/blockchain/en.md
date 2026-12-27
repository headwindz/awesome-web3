---
term: "Blockchain"
topic: "blockchain-basics"
definition: "A blockchain is a shared history of records linked by cryptographic hashes. Nodes check new blocks against common rules and use consensus to choose a history."
---

Imagine correcting yesterday’s payment by editing a block. Its fingerprint changes, but the next block still points to the old fingerprint. A node checking the link can spot the mismatch.

A new [block](../block/en.md) includes a reference to earlier history. Changing an earlier block changes what later blocks reference, so the network's consensus rules determine which history participants accept. A chain can agree that a transaction was recorded without proving that an offchain statement attached to it was true.

<Parents />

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

## Reconstructing past ownership

A ticket issuer wants to know who held a pass when doors opened. It chooses a settled block as a cutoff and reads the ticket contract at that block using a node with historical state. A transfer the next morning changes the current owner while the earlier query still identifies the eligible account.

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
