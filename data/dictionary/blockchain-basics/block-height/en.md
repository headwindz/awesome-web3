---
term: "Block Height"
topic: "blockchain-basics"
definition: "Block height counts the steps back to the first block on a chain. Competing blocks can have the same height."
aliases: ["Block Number"]
---

A payment in block 800 has three confirmations when the tip reaches 802. Count blocks 800, 801 and 802. Subtracting the heights alone misses the block that included the payment.

Two competing blocks can share a height because both extend the same parent. A [block explorer](../block-explorer/en.md) generally shows the block from the history it currently follows, while the block hash identifies the specific block.

<ConfirmationCount />

## Identifying an exact point in history

Suppose two Bitcoin miners produce a block that extends height 900,000. Each candidate has height 900,001, and each has its own hash. If a recipient records an observation from one of those blocks, the height reports its position, while the hash preserves which candidate the recipient checked.

## Height when comparing networks or dates

Height measures the count of parent links from a particular chain's genesis. It does not convert directly to elapsed time, since protocols have different schedules and may miss opportunities to produce blocks. For a historical balance, identify the chain and the exact block reference, then use a node or service that can answer queries at that point.

## What if block 800 drops out?

If a competing branch replaces block 800 and includes the payment at 802 instead, its count falls to one at that same tip. Check the block hash before applying the counting rule.

## Resuming an interrupted scan

An indexer saves the height and hash after processing each block. On restart it asks a node for the block at the saved height. If the hash differs, the indexer walks back to the last match, undoes later entries and scans the replacement branch. Simply advancing one height would leave stale credits in the database.

## Further reading

- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
