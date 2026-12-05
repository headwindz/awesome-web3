---
term: "IPFS (InterPlanetary File System)"
topic: "networks-scaling"
definition: "A peer-to-peer protocol for addressing and retrieving data by its content."
---

An IPFS content identifier depends on the underlying content and encoding. If nobody retains a copy, the identifier can still be valid while the data is unreachable. Pinning keeps a copy on a node that agrees to retain it.

If a file changes, its IPFS content identifier generally changes too. The identifier tells a client what content to verify, but a peer still has to serve it. This matters when [NFT metadata](../../tokens-nfts/nft-metadata/en.md) points to IPFS and the underlying files need to remain retrievable.

## Why an identifier follows the content

With a content identifier, a client can request matching bytes from a peer or through a gateway. A change to the content generally changes the identifier. That makes the identifier useful when a publisher wants readers to verify they retrieved the intended file regardless of which peer supplied it.

## Someone still needs to keep the bytes

A content identifier does not reserve permanent storage. A node or service must retain the content and make it reachable. An NFT may reference an IPFS identifier while a collection arranges pinning separately. To diagnose a missing file, check both the stored reference and whether providers can deliver it.

## Why a file's address changes when you edit it

An NFT can point to an image through an IPFS content identifier. If an artist changes the pixels and adds the new file, it gets a different identifier under the same import settings. The old identifier can still refer to the old content, provided a peer or pinning service continues to make it available.

## Further reading

- [What is IPFS?](https://docs.ipfs.tech/concepts/what-is-ipfs/)
- [IPFS persistence and pinning](https://docs.ipfs.tech/concepts/persistence/)
