---
term: "NFT Metadata"
topic: "tokens-nfts"
definition: "Descriptive data associated with an NFT, such as its name, attributes, or a reference to media."
aliases: ["Token URI","Metadata URI"]
---

ERC-721 can expose a token URI, and ERC-1155 defines a URI mechanism that can include a token ID placeholder. That URI may point to content on a server, IPFS, or data encoded onchain. The token contract, metadata, media, and any legal rights can have separate storage and ownership rules.

A token URI may return a name, image reference, and traits. If it points to [IPFS](../../networks-scaling/ipfs-interplanetary-file-system/en.md), a content identifier can make changes detectable. The rules for changing the URI and retaining access to referenced files matter independently.

## From token ID to display data

A collection contract can expose a URI for an item. Applications fetch the referenced data for its name, image, and traits. Some contracts return data directly, while others reference an HTTP server or content-addressed file. The URI format and application cache affect what users see.

## Why metadata may change

A collection may support a reveal by changing its URI or changing the data a stable URI returns. A fixed content identifier can make a particular file verifiable, while someone still needs to serve it. Inspect who can edit the reference and what keeps the artwork available.

## Why artwork can change while ownership stays put

A token's metadata can point to a name, image and attributes. If the contract allows the metadata pointer to change, a collection can reveal artwork without moving anyone's token. Availability can also change when the metadata depends on a server that goes offline.

## Further reading

- [ERC-721 NFT metadata extension](https://eips.ethereum.org/EIPS/eip-721#specification)
- [ERC-1155 metadata specification](https://eips.ethereum.org/EIPS/eip-1155#metadata)
