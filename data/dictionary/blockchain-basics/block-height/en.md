---
term: "Block Height"
topic: "blockchain-basics"
definition: "A block’s position relative to the genesis block, which is normally at height zero."
aliases: ["Block Number"]
---

Each block extends its parent by one height. Competing blocks can share a height when they extend the same parent, so explorers use block hashes when they need to identify a particular block. On a proof-of-stake chain such as Ethereum, slots can pass without a block and therefore count something different.

Two competing blocks can share a height because both extend the same parent. A [block explorer](../block-explorer/en.md) generally shows the block from the history it currently follows, while the block hash identifies the specific block.

## Identifying an exact point in history

Suppose two Bitcoin miners produce a block that extends height 900,000. Each candidate has height 900,001, and each has its own hash. If a recipient records an observation from one of those blocks, the height reports its position, while the hash preserves which candidate the recipient checked.

## Height when comparing networks or dates

Height measures the count of parent links from a particular chain's genesis. It does not convert directly to elapsed time, since protocols have different schedules and may miss opportunities to produce blocks. For a historical balance, identify the chain and the exact block reference, then use a node or service that can answer queries at that point.

## Counting the blocks after a payment

Suppose a transaction appears at height 500 and the chain tip is now 502. On that branch, two blocks follow the block containing the payment. An explorer that counts the inclusion block as the first confirmation would show three confirmations.

## Further reading

- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
