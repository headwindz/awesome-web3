---
term: "Generative Art"
topic: "tokens-nfts"
definition: "Generative art uses rules written by an artist to produce works that vary with inputs such as a random seed."
---

An artist writes rules for drawing a forest. One seed places a tree beside a lake, another puts it on a hill. Keeping the rules and seed fixed can let a viewer reproduce the image.

A generative collection can use a seed to select colors, shapes, or rules each time an artwork is produced. An [NFT](../nft-non-fungible-token/en.md) project may store the seed or output onchain, but where the program and the artwork live depends on the project.

<Forest />

## How a seed becomes a work

A creator writes a program that maps an input seed to choices such as shapes, colors, or layout. A collection can derive a seed at issuance and use the same program to reproduce the result. The project decides how much variation the algorithm permits and how seeds are selected.

## What needs to survive for reproduction

Some works store generation code and inputs onchain, while others reference files or depend on a rendering environment. The token may preserve the seed even if the current image is hosted elsewhere. Check what is retained and what software is needed to render the work later.

## From a seed to a finished image

An artist writes rules for choosing shapes, colors and placement, then gives the program a seed. If the algorithm is deterministic, the same seed and code produce the same output. A collection can store the code or seed onchain, or link to assets generated and stored elsewhere.

## Reproducing a work years later

An archive keeps the token’s seed, the project script and the precise library versions it called. A changed random-number routine can map the same seed to a different sequence of colors. Render a known token and compare it with a reference image before migrating the collection to a new viewer.

## Further reading

- [Art Blocks protocol overview](https://github.com/ArtBlocks/artblocks-docs/blob/main/protocol/overview.md)
- [Art Blocks documentation](https://github.com/ArtBlocks/artblocks-docs)
