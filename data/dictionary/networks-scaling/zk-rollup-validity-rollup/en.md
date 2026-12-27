---
term: "ZK-Rollup (Validity Rollup)"
topic: "networks-scaling"
definition: "A ZK-rollup batches transactions and submits a validity proof for the base chain to check. The transaction data can still be public."
aliases: ["ZK Rollup","Validity Rollup"]
---

A rollup can publish transaction data openly and still use a zero-knowledge proof to verify a batch. Here the immediate benefit is that the base chain can check many updates together.

A prover produces evidence that a batch followed the rollup's transition rules, and the settlement contract checks the [validity proof](../validity-proof/en.md). Users also need access to sufficient data to reconstruct the chain state under the rollup's design.

<BatchCost />

## What the settlement contract checks

A prover produces cryptographic evidence that a batch follows the rules represented by a circuit or proving program. The base-chain verifier checks the proof against public inputs and commitments. A successful verification can authorize the new state without rerunning every operation on the base chain.

## What users still need to inspect

The proof's statement, data availability, and upgrade controls determine different assurances. A rollup may publish the data required to reconstruct balances even though it uses a zero-knowledge proof system. Privacy depends on the complete system, including which inputs and transaction details it makes public.

## Where proof checking and user data fit together

A batch of transfers updates balances on the rollup. Its proof can establish that the new balances follow the rules, and available state data lets others reconstruct the information they need to interact with it. A validity proof can be used for correctness even when ordinary transaction details are public.

## How it works

1. **Execute a batch**: The rollup processes a group of transactions and computes an updated state.
2. **Produce a proof**: A prover checks the state transition against the rollup’s rules and produces a validity proof.
3. **Verify on Layer 1**: A settlement contract verifies the proof. The rollup also makes the required state reconstruction data available.

## When proof generation falls behind

A dashboard shows executed batch 120, published batch 118 and verified batch 114. A transfer in batch 117 has already reached the publication stage but still waits for verification. Tracking all three counters helps distinguish a delay in posting data from a backlog at the prover or verifier.

## Further reading

- [Ethereum ZK-rollup guide](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [ZKsync data availability implementation](https://docs.zksync.io/zksync-protocol/rollup/data-availability)
