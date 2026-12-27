---
term: "ERC-1155"
topic: "tokens-nfts"
definition: "ERC-1155 lets one contract manage many token types. A single transfer can move several item IDs and quantities together."
---

A game wants 500 identical potions and a unique crown. One ERC-1155 contract can track 500 units under one ID and a single unit under another.

A game could use token ID 1 for thousands of identical potions and ID 2 for a single trophy in the same contract. ERC-1155 supports that mix and can move multiple IDs in one call, whereas [ERC-721](../erc-721/en.md) records one owner per individual token ID.

<Inventory />

## One contract can manage many token types

A game can represent stackable resources and individually issued items using different IDs in the same contract. An address can hold a quantity for each ID. The contract can process batch transfers, allowing several items to move within one call.

## Reading quantities and approvals

An ID in an ERC-1155 collection may have many copies or only one. Check the quantity, supply rules, and metadata for the intended type. Operator approval can apply across the owner's assets in that contract, which matters when the interface shows only the item being listed.

## One contract for several game items

A game contract can use ID 1 for interchangeable potions and ID 2 for a limited set of badges. The balance of a wallet depends on both the wallet and item ID. The standard also provides a batch operation, which a game can use to transfer several IDs together.

## Delivering a starter pack

A game sends one sword of ID 12 and fifty potions of ID 31. The batch transfer pairs the ID list [12, 31] with amounts [1, 50] by position. If the sender has only forty potions, the complete batch fails, keeping the starter pack together.

## Further reading

- [ERC-1155 standard](https://eips.ethereum.org/EIPS/eip-1155)
- [OpenZeppelin ERC-1155 guide](https://docs.openzeppelin.com/contracts/5.x/erc1155)
