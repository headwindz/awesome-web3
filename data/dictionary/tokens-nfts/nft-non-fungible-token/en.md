---
term: "NFT (Non-Fungible Token)"
topic: "tokens-nfts"
definition: "A non-fungible token (NFT) is a distinct digital record whose ownership a blockchain tracks. Rights to associated artwork depend on separate terms."
---

Two tickets cost the same but admit you to different seats. Returning ticket 12 in place of ticket 13 changes who sits where. The individual identifier matters even at equal prices.

A collector can verify which address owns an NFT by reading its contract and ID. Its artwork may be referenced through [NFT metadata](../nft-metadata/en.md), and copyright or licensing follows the project's legal terms rather than the ownership field alone.

<Inventory />

## What the contract tracks

The ledger identifies an NFT through its network, contract, and ID. Transferring it changes the recorded owner. The metadata can point to an image, a ticket, or another identifier. What an application does for the owner depends on the system that recognizes the token.

## Ownership, access, and licensing

A ticket issuer can choose to recognize the current owner at entry. An art project can publish a license with reuse terms. These rights depend on the external arrangement and the token's metadata and contract. Inspect the relevant terms if the purpose goes beyond holding or transferring the token.

## Reading ownership and usage rights separately

An event issues two digital tickets with different seat numbers. A wallet can hold the token for seat 14, while the issuer defines what admission that token grants. The ownership record identifies who controls the token. The event terms define how it can be used.

## Verifying a ticket at the door

A venue checks the ticket contract and token ID, then asks the current owner to sign a fresh check-in message. The scanner records that the ticket has been used. Without that last record the same owner could present the valid token again, because ownership and admission are separate facts.

## Further reading

- [ERC-721 standard](https://eips.ethereum.org/EIPS/eip-721)
- [Creative Commons NFT FAQ](https://creativecommons.org/cc-and-nfts/)
- [Sign-In with Ethereum challenges](https://eips.ethereum.org/EIPS/eip-4361)
