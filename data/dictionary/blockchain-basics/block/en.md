---
term: "Block"
topic: "blockchain-basics"
definition: "A block groups transactions in a particular order and links them to the previous block. Nodes check the block before accepting its changes."
---

Two transfers share a block number. Which happened first? On Ethereum the transaction index gives their order within that block, even though both show the same block timestamp.

A block combines a header with transactions or references to the data the protocol requires. Nodes check it against prior state and the [consensus rules](../consensus-mechanism/en.md) before accepting it as part of their history.

<TransactionOrder />

## The header and what it commits to

A block header gives other nodes a compact way to refer to the block and check its relationship to the chain. Commitments in the header let a verifier check whether specific data matches what the producer published. The full block supplies transaction details and the data needed by nodes that independently verify execution under the chain's rules.

## Why two blocks can be valid at once

Imagine two producers building on the same parent with different sets of payments. Each block can satisfy the rules on its own. Nodes might see different candidates first, then converge as more work or votes arrive. An explorer uses a block hash to identify the exact block even if the accepted block at that height changes.

## Reading a block in an explorer

A block page typically shows a height, a hash and a list of transactions. The height places the block in the chain, and the hash identifies that particular block. If two competing blocks are produced at the same height, their hashes distinguish them while nodes determine which branch to follow.

## Replaying a busy block

Suppose an Ethereum account starts with six tokens, receives four at index 2 and sends nine at index 5. A replay starts from the parent block and applies the credit first. Checking the debit against the opening balance alone would wrongly suggest that the transfer had to fail.

## Further reading

- [Bitcoin block header reference](https://developer.bitcoin.org/reference/block_chain.html#block-headers)
- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
