---
term: "NFT (Non-Fungible Token)"
topic: "tokens-nfts"
definition: "A blockchain token with a distinct identifier, often used to represent a collectible, membership, or other claim."
---

The token standard can identify the wallet recorded as owner and enable transfers. Media availability and any copyright or license depend on metadata, storage, and separate rights terms.

A collector can verify which address owns an NFT by reading its contract and ID. Its artwork may be referenced through [NFT metadata](../nft-metadata/en.md), and copyright or licensing follows the project's legal terms rather than the ownership field alone.

## What the contract tracks

The ledger identifies an NFT through its network, contract, and ID. Transferring it changes the recorded owner. The metadata can point to an image, a ticket, or another identifier. What an application does for the owner depends on the system that recognizes the token.

## Ownership, access, and licensing

A ticket issuer can choose to recognize the current owner at entry. An art project can publish a license with reuse terms. These rights depend on the external arrangement and the token's metadata and contract. Inspect the relevant terms if the purpose goes beyond holding or transferring the token.

## Reading ownership and usage rights separately

An event issues two digital tickets with different seat numbers. A wallet can hold the token for seat 14, while the issuer defines what admission that token grants. The ownership record identifies who controls the token. The event terms define how it can be used.

## Further reading

- [ERC-721 standard](https://eips.ethereum.org/EIPS/eip-721)
- [Creative Commons NFT FAQ](https://creativecommons.org/cc-and-nfts/)
