---
term: "Layer 2"
topic: "networks-scaling"
definition: "A layer 2 processes activity outside a base blockchain and relies on that chain to enforce settlement, allowing more users to share its capacity."
---

A game records a hundred moves on a rollup. The base chain may show just one batch submission covering all of them. Look on the rollup to find an individual turn.

A [rollup](../rollup/en.md) can process many user transactions outside the base chain and post what the base chain needs to verify results. The label L2 alone does not tell users who orders transactions or what they must wait for to withdraw.

<BatchCost />

## How execution moves above the base chain

A rollup can process a batch of actions and send the base chain a commitment along with the data or proof required by its design. A payment-channel system instead updates balances among participants and uses the base chain when opening, closing, or resolving a dispute.

## How to compare assurances

Ask what a user can do if an operator is offline or refuses a transaction. The answer can depend on data availability, withdrawal rules, and which contracts or parties verify the result. Fast acknowledgment and the ability to exit to the base chain are separate properties.

## Why confirmation can have multiple stages

A rollup wallet can show that a transfer ran on layer 2 before a corresponding commitment settles on layer 1. Each stage gives different assurances. A direct withdrawal to layer 1 may require waiting for the system's proof or challenge conditions, depending on the design.

## Why similar calls can cost different amounts

Two calls perform the same arithmetic but one includes a long list of recipients. On a rollup that charges separately for posting data, the second call may cost more even if execution estimates are similar. Compare the published-data component and the execution component at the same time when profiling a batch payment.

## Further reading

- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
