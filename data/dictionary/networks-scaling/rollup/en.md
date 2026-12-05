---
term: "Rollup"
topic: "networks-scaling"
definition: "A scaling system that executes transactions outside its settlement layer and publishes batches of data and commitments to it."
---

A rollup batches execution outside the base network and publishes the data needed to reconstruct the result. Optimistic designs allow posted claims to be challenged, while validity designs submit a proof for each accepted state update.

A rollup operator batches transactions and posts data or commitments to the base chain according to the rollup's design. An [optimistic rollup](../optimistic-rollup/en.md) provides a challenge process, while a [validity rollup](../zk-rollup-validity-rollup/en.md) proves the correctness of an update.

## Compressing what the base chain needs to do

A rollup executes many user transactions and submits batches or commitments to the base chain. Verification can use a challenge process or a validity proof. The aim is to share base-layer costs across many operations while relying on the settlement layer for specified guarantees.

## Following the lifecycle of a rollup payment

A sequencer can give an early receipt. The batch data, state claim, and base-layer settlement can follow at different times. Read the rollup's status labels as evidence of these stages. Withdrawal readiness depends on how the bridge defines an acceptable claim.

## Sharing the cost of a batch

Suppose hundreds of transfers are executed on a separate layer. The rollup compresses the relevant data and publishes the batch through its settlement design. Many users share publication costs, while proofs or disputes let the base chain enforce rules for the claimed results.

## Further reading

- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
