---
term: "Fungible Token"
topic: "tokens-nfts"
definition: "A token where each unit is interchangeable and identical in value. Currencies like Bitcoin and Ethereum are fungible - one BTC is always equal to another BTC in value and function."
---

A balance records the quantity an address holds. Units of the same contract and denomination are interchangeable at the protocol level, while similarly named tokens on different contracts can represent different assets.

In a fungible token contract, one unit of a given asset is interchangeable with another unit of the same asset. Quantities matter to the owner, while the identity of each unit generally does not. An [NFT](./nft-non-fungible-token.md) instead tracks individually identified tokens.

## Equal quantities within a ledger

A fungible token balance counts interchangeable units under one contract or protocol. A holder can receive five units, send two, and retain three without selecting individual token IDs. Wallet display precision can translate the underlying integer into a more readable amount.

## Where interchangeability stops

Two tokens can have the same name or target value while having different issuers, contracts, or redemption terms. Interchangeability describes units within the relevant asset. Compare contract addresses and networks before assuming one balance can substitute for another in a particular application.

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solana token basics](https://solana.com/docs/tokens)
