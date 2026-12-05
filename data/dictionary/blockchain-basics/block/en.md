---
term: "Block"
topic: "blockchain-basics"
definition: "A unit of blockchain history containing protocol data such as a batch of transactions and a reference to the preceding block."
---

A block normally references its parent’s hash, so changing older block data also changes what later blocks would need to reference. Block headers carry protocol-specific metadata. For example, Bitcoin headers commit to transactions using a Merkle root, while Ethereum also commits to state and receipts.

A block combines a header with transactions or references to the data the protocol requires. Nodes check it against prior state and the [consensus rules](../consensus-mechanism/en.md) before accepting it as part of their history.

## The header and what it commits to

A block header gives other nodes a compact way to refer to the block and check its relationship to the chain. Commitments in the header let a verifier check whether specific data matches what the producer published. The full block supplies transaction details and the data needed by nodes that independently verify execution under the chain's rules.

## Why two blocks can be valid at once

Imagine two producers building on the same parent with different sets of payments. Each block can satisfy the rules on its own. Nodes might see different candidates first, then converge as more work or votes arrive. An explorer uses a block hash to identify the exact block even if the accepted block at that height changes.

## Reading a block in an explorer

A block page typically shows a height, a hash and a list of transactions. The height places the block in the chain, and the hash identifies that particular block. If two competing blocks are produced at the same height, their hashes distinguish them while nodes determine which branch to follow.

## Further reading

- [Bitcoin block header reference](https://developer.bitcoin.org/reference/block_chain.html#block-headers)
- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
