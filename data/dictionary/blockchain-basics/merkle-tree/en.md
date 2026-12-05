---
term: "Merkle Tree"
topic: "blockchain-basics"
definition: "A data structure that efficiently summarizes and verifies large sets of data using cryptographic hashes. Blockchains use Merkle trees to verify transaction integrity without downloading entire blocks."
---

A proof can show that a transaction belongs to a block by supplying the sibling hashes along one path to the root. The verifier can check inclusion without downloading every transaction in the block.

A proof for one leaf contains neighboring hashes from the path to the root. A verifier can recompute that path with a [hash function](../hash/en.md) and compare the result with a known root, without downloading the entire tree.

## Checking one item in a large batch

Picture eight transaction digests as leaves. To prove that one digest is included, supply its sibling and the sibling subtree at each level above it. The verifier hashes the pairs in the specified order and compares the computed root with the root it already has. The proof grows with the tree's height, which makes it much smaller than the full list for large batches.

## The proof needs a trustworthy root

A valid path shows that an item belongs to the tree represented by that root. A dishonest server can also build a different tree and give you a consistent proof against its own root. In Bitcoin, the intended root comes from the block header. Confidence in that header is a separate question that depends on how the client verifies the chain.

## Proving a single transaction belongs

Imagine four transactions A, B, C and D. Pair their hashes, then hash the two results together to get the root. To prove A is included, you need the hash of B and the combined hash for C and D, with their positions. A verifier can rebuild the root from those pieces and compare it with the root in a trusted block header.

## How it works

1. **Hash the items**: Each item becomes a leaf digest.
2. **Combine neighboring hashes**: Repeat on each level until one root remains.
3. **Check a proof**: Rebuild the root for one leaf using the sibling hashes along its path.

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
