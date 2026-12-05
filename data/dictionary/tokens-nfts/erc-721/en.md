---
term: "ERC-721"
topic: "tokens-nfts"
definition: "An Ethereum standard for tracking distinct token IDs and transferring ownership of those tokens."
---

Within an ERC-721 contract, a token ID identifies a specific NFT. Ownership and transfer are standard interfaces. Metadata is optional and can point to a separate resource.

With ERC-721, ownership is tracked by token ID within a contract. An app can ask who owns a specific ID and may separately load its [metadata](../nft-metadata/en.md). Two collections can both have a token numbered 42 because the contract is part of the identity.

## A contract and ID identify the item

An ERC-721 collection can track who owns each token ID and who can transfer it. Two IDs in the same collection are separate entries even if their metadata points to similar artwork. The combination of chain, contract address, and ID identifies the item.

## How metadata and approval fit in

A wallet can ask for a metadata URI and use it to display a name or image. Storage and update policies determine whether those properties can change. Collection-wide operator approvals can govern transfers for multiple items, so review the permission's scope when using a marketplace.

## How a marketplace identifies one collectible

An ERC-721 collection can contain tokens numbered 1 through 100. The contract address and token ID together identify a collectible on a given chain. A marketplace can ask who owns ID 34, then load its metadata to show the image and attributes.

## Further reading

- [ERC-721 standard](https://eips.ethereum.org/EIPS/eip-721)
- [OpenZeppelin ERC-721 guide](https://docs.openzeppelin.com/contracts/5.x/erc721)
