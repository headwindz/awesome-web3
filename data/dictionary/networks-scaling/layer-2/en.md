---
term: "Layer 2"
topic: "networks-scaling"
definition: "A secondary framework built on top of a Layer 1 blockchain to improve scalability and reduce transaction costs. Examples include optimistic rollups (Arbitrum, Optimism), ZK-rollups (zkSync, StarkNet), and sidechains (Polygon). L2s process transactions off-chain and settle on the main chain."
---

A rollup can provide a quick execution acknowledgment before its data or proof reaches the base layer. Users who need stronger guarantees should check the layer at which settlement occurs and the design’s withdrawal rules.

A [rollup](../rollup/en.md) can process many user transactions outside the base chain and post what the base chain needs to verify results. The label L2 alone does not tell users who orders transactions or what they must wait for to withdraw.

## How execution moves above the base chain

A rollup can process a batch of actions and send the base chain a commitment along with the data or proof required by its design. A payment-channel system instead updates balances among participants and uses the base chain when opening, closing, or resolving a dispute.

## How to compare assurances

Ask what a user can do if an operator is offline or refuses a transaction. The answer can depend on data availability, withdrawal rules, and which contracts or parties verify the result. Fast acknowledgment and the ability to exit to the base chain are separate properties.

## Why confirmation can have multiple stages

A rollup wallet can show that a transfer ran on layer 2 before a corresponding commitment settles on layer 1. Each stage gives different assurances. A direct withdrawal to layer 1 may require waiting for the system's proof or challenge conditions, depending on the design.

## Further reading

- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
