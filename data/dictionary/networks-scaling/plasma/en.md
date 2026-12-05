---
term: "Plasma"
topic: "networks-scaling"
definition: "An early Layer 2 scaling framework for Ethereum that uses child chains to process transactions off the main chain. While largely superseded by rollups, Plasma introduced important concepts for scaling including fraud proofs and periodic commitments to the main chain."
---

A Plasma operator commits summaries to Ethereum while keeping much of the transaction data offchain. Users need access to the right data to demonstrate ownership and exit, which makes data withholding a central design concern.

A Plasma system posts commitments to a base chain while keeping many transactions outside it. Users need to detect invalid behavior and may have to use an exit mechanism. [Data availability](../data-availability/en.md) matters because missing transaction data makes it harder to demonstrate rightful ownership during an exit.

## Why historical designs centered on exits

A Plasma child chain can post commitments to Ethereum while much of its transaction data stays with the operator or users. If a dishonest or unavailable operator causes trouble, users rely on an exit mechanism and their evidence to recover assets.

## How it differs from a rollup

An operator withholding transaction data makes it difficult for other users to reconstruct a child chain's history. Rollup designs use a data-availability arrangement intended to let independent parties reconstruct relevant state. Each scaling design chooses where to hold data and how users can protect their claims.

## Why exits matter in a Plasma design

Imagine a child chain with a commitment recorded on Ethereum. A user who wants to withdraw needs evidence of their entitlement under the exit rules. The design relies on data and monitoring assumptions because a commitment is small and does not itself deliver every child-chain transaction.

## Further reading

- [Ethereum Plasma chains](https://ethereum.org/developers/docs/scaling/plasma/)
- [Ethereum data availability](https://ethereum.org/developers/docs/data-availability/)
