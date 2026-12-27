---
term: "Plasma"
topic: "networks-scaling"
definition: "Plasma is a scaling design that keeps transaction data on a child chain and lets users claim funds on the parent chain using evidence they retain."
---

Imagine an operator stops sharing payment records. In a Plasma system, the last evidence you saved may become crucial when asking the base chain to release your funds.

A Plasma system posts commitments to a base chain while keeping many transactions outside it. Users need to detect invalid behavior and may have to use an exit mechanism. [Data availability](../data-availability/en.md) matters because missing transaction data makes it harder to demonstrate rightful ownership during an exit.

<ExitLab />

## Why historical designs centered on exits

A Plasma child chain can post commitments to Ethereum while much of its transaction data stays with the operator or users. If a dishonest or unavailable operator causes trouble, users rely on an exit mechanism and their evidence to recover assets.

## How it differs from a rollup

An operator withholding transaction data makes it difficult for other users to reconstruct a child chain's history. Rollup designs use a data-availability arrangement intended to let independent parties reconstruct relevant state. Each scaling design chooses where to hold data and how users can protect their claims.

## Why exits matter in a Plasma design

Imagine a child chain with a commitment recorded on Ethereum. A user who wants to withdraw needs evidence of their entitlement under the exit rules. The design relies on data and monitoring assumptions because a commitment is small and does not itself deliver every child-chain transaction.

## What a user needs to exit

In a UTXO-based Plasma design, a user keeps the transaction that created an output and evidence of its inclusion. An exit request identifies that output. During the challenge period another participant can present a later spend. This explains why a wallet needs to preserve history and monitor exits even when its displayed balance looks correct.

## Further reading

- [Ethereum Plasma chains](https://ethereum.org/developers/docs/scaling/plasma/)
- [Ethereum data availability](https://ethereum.org/developers/docs/data-availability/)
