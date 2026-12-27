---
term: "Blob (EIP-4844)"
topic: "networks-scaling"
definition: "An EIP-4844 blob carries data that Ethereum makes available for a limited time. Rollups use blobs to publish batches under a separate fee market."
aliases: ["Blob","EIP-4844"]
---

You can still find a [rollup](../rollup/en.md) transaction on Ethereum months after your node stops serving the batch it carried. The transaction and the batch bytes have different lifetimes.

<BlobLab />

## What a contract can see

With ordinary calldata, the receiving contract can read the input bytes as it runs. With a blob, the contract can use the BLOBHASH instruction to read a versioned hash that refers to the data. The full payload travels separately. A rollup node downloads it to reconstruct the batch.

That separation suits data that other nodes need to read but the Ethereum contract itself doesn’t need to process byte by byte. The sender pays for execution gas and, separately, blob gas. A change in one price needn’t produce the same change in the other.

## Replaying an old batch

An archive can keep the bytes after the network’s required availability period. A node rebuilding history can check an archived copy against the commitment referenced by the transaction. The commitment alone can’t recreate a missing copy.

## Budgeting for batch publication

An EIP-4844 blob consists of 4,096 field elements of 32 bytes each. A batcher packing one more encoded element than fits in a single blob needs a second blob or must defer part of the batch. Waiting for more transactions can spread that fixed allocation over more users at the cost of later publication.

## Further reading

- [EIP-4844 blob transaction specification](https://eips.ethereum.org/EIPS/eip-4844)
- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
