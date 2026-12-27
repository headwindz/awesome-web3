---
term: "NFT Metadata"
topic: "tokens-nfts"
definition: "NFT metadata describes a token’s name, traits and media. A wallet often follows a link from the contract to retrieve these details."
aliases: ["Token URI","Metadata URI"]
---

A gallery shows the right owner but a blank thumbnail. Its request for the ownership record succeeded. Fetching the description file or the image it points to may have failed.

A token URI may return a name, image reference, and traits. If it points to [IPFS](../../networks-scaling/ipfs-interplanetary-file-system/en.md), a content identifier can make changes detectable. The rules for changing the URI and retaining access to referenced files matter independently.

<Gallery />

## From token ID to display data

A collection contract can expose a URI for an item. Applications fetch the referenced data for its name, image, and traits. Some contracts return data directly, while others reference an HTTP server or content-addressed file. The URI format and application cache affect what users see.

## Why metadata may change

A collection may support a reveal by changing its URI or changing the data a stable URI returns. A fixed content identifier can make a particular file verifiable, while someone still needs to serve it. Inspect who can edit the reference and what keeps the artwork available.

## Why artwork can change while ownership stays put

A token's metadata can point to a name, image and attributes. If the contract allows the metadata pointer to change, a collection can reveal artwork without moving anyone's token. Availability can also change when the metadata depends on a server that goes offline.

## Resolving an ERC-1155 metadata template

An ERC-1155 URI can contain the placeholder {id}. For token 26 the client converts the number to hexadecimal 1a and pads it on the left with 62 zeros to make 64 lowercase characters. Substituting decimal 26 instead can make an existing item appear to have missing artwork.

## Further reading

- [ERC-721 NFT metadata extension](https://eips.ethereum.org/EIPS/eip-721#specification)
- [ERC-1155 metadata specification](https://eips.ethereum.org/EIPS/eip-1155#metadata)
