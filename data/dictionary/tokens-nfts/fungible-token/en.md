---
term: "Fungible Token"
topic: "tokens-nfts"
definition: "Fungible tokens are interchangeable units of the same asset. A contract can track how many units each account holds without numbering them individually."
---

A game credits you three gold coins and later five more. When you spend two, the shop only checks that you have enough. It never asks which particular two you chose.

In a fungible token contract, one unit of a given asset is interchangeable with another unit of the same asset. Quantities matter to the owner, while the identity of each unit generally does not. An [NFT](../nft-non-fungible-token/en.md) instead tracks individually identified tokens.

<Inventory />

## Equal quantities within a ledger

A fungible token balance counts interchangeable units under one contract or protocol. A holder can receive five units, send two, and retain three without selecting individual token IDs. Wallet display precision can translate the underlying integer into a more readable amount.

## Where interchangeability stops

Two tokens can have the same name or target value while having different issuers, contracts, or redemption terms. Interchangeability describes units within the relevant asset. Compare contract addresses and networks before assuming one balance can substitute for another in a particular application.

## Why two units can be combined

If a wallet receives 2 units and later 3 units of the same fungible token on the same chain, it can display a balance of 5. The units can be spent without choosing a particular serial number. A token with the same symbol from another contract can be a separate asset.

## Returning equivalent units

A shop receives ten units from each of two customers into one account. Refunding the first customer requires ten available units of the same token. The shop’s accounting system keeps the original payment reference because the shared balance cannot tell which units came from which order.

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solana token basics](https://solana.com/docs/tokens)
