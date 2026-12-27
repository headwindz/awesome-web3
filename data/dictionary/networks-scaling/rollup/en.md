---
term: "Rollup"
topic: "networks-scaling"
definition: "A rollup executes transactions in batches outside the base chain and publishes data there so others can reconstruct the results."
---

A thousand transfers can share the cost of one batch submission. Each sender still has an individual balance change, just as many entries can appear on one bank statement.

A rollup operator batches transactions and posts data or commitments to the base chain according to the rollup's design. An [optimistic rollup](../optimistic-rollup/en.md) provides a challenge process, while a [validity rollup](../zk-rollup-validity-rollup/en.md) proves the correctness of an update.

<BatchCost />

## Compressing what the base chain needs to do

A rollup executes many user transactions and submits batches or commitments to the base chain. Verification can use a challenge process or a validity proof. The aim is to share base-layer costs across many operations while relying on the settlement layer for specified guarantees.

## Following the lifecycle of a rollup payment

A sequencer can give an early receipt. The batch data, state claim, and base-layer settlement can follow at different times. Read the rollup's status labels as evidence of these stages. Withdrawal readiness depends on how the bridge defines an acceptable claim.

## Sharing the cost of a batch

Suppose hundreds of transfers are executed on a separate layer. The rollup compresses the relevant data and publishes the batch through its settlement design. Many users share publication costs, while proofs or disputes let the base chain enforce rules for the claimed results.

## Finding one payment inside a batch

A receipt places a transfer in L2 block 480. A batch index maps blocks 450 through 499 to one publication on the base chain. The publication transaction may name only the batch submitter and a protocol contract. Keep the L2 receipt to identify the payer and the batch reference to track settlement.

## Further reading

- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
