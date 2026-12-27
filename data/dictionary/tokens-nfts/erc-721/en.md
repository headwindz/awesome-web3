---
term: "ERC-721"
topic: "tokens-nfts"
definition: "ERC-721 defines how contracts track ownership and transfers of distinct tokens. A token ID identifies one item within a contract."
---

Two collections each sell token 42 on the same chain. To identify the one you mean, pair the number with the collection’s contract address.

With ERC-721, ownership is tracked by token ID within a contract. An app can ask who owns a specific ID and may separately load its [metadata](../nft-metadata/en.md). Two collections can both have a token numbered 42 because the contract is part of the identity.

<TicketHistory />

## A contract and ID identify the item

An ERC-721 collection can track who owns each token ID and who can transfer it. Two IDs in the same collection are separate entries even if their metadata points to similar artwork. The combination of chain, contract address, and ID identifies the item.

## How metadata and approval fit in

A wallet can ask for a metadata URI and use it to display a name or image. Storage and update policies determine whether those properties can change. Collection-wide operator approvals can govern transfers for multiple items, so review the permission's scope when using a marketplace.

## How a marketplace identifies one collectible

An ERC-721 collection can contain tokens numbered 1 through 100. The contract address and token ID together identify a collectible on a given chain. A marketplace can ask who owns ID 34, then load its metadata to show the image and attributes.

## Sending an NFT to a contract

When safeTransferFrom sends an NFT to a contract with code, the recipient must return the expected value from onERC721Received. A vault can use that callback to record the depositor and token ID. An incompatible response reverts the transfer, helping avoid deposits into contracts unable to handle them.

## Further reading

- [ERC-721 standard](https://eips.ethereum.org/EIPS/eip-721)
- [OpenZeppelin ERC-721 guide](https://docs.openzeppelin.com/contracts/5.x/erc721)
