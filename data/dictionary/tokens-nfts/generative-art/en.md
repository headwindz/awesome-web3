---
term: "Generative Art"
topic: "tokens-nfts"
definition: "Art created through algorithms that combine randomness with predefined rules and layers. Many NFT collections use generative art to create unique variations from a set of traits, with rarity determined by algorithms."
---

An artist designs a system that produces variations. Some blockchain projects use a seed to run the same procedure reproducibly, while the token and the way the artwork renders are separate pieces.

A generative collection can use a seed to select colors, shapes, or rules each time an artwork is produced. An [NFT](../nft-non-fungible-token/en.md) project may store the seed or output onchain, but where the program and the artwork live depends on the project.

## How a seed becomes a work

A creator writes a program that maps an input seed to choices such as shapes, colors, or layout. A collection can derive a seed at issuance and use the same program to reproduce the result. The project decides how much variation the algorithm permits and how seeds are selected.

## What needs to survive for reproduction

Some works store generation code and inputs onchain, while others reference files or depend on a rendering environment. The token may preserve the seed even if the current image is hosted elsewhere. Check what is retained and what software is needed to render the work later.

## From a seed to a finished image

An artist writes rules for choosing shapes, colors and placement, then gives the program a seed. If the algorithm is deterministic, the same seed and code produce the same output. A collection can store the code or seed onchain, or link to assets generated and stored elsewhere.

## Further reading

- [Art Blocks protocol overview](https://github.com/ArtBlocks/artblocks-docs/blob/main/protocol/overview.md)
- [Art Blocks documentation](https://github.com/ArtBlocks/artblocks-docs)
