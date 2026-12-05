---
term: "Validity Proof"
topic: "networks-scaling"
definition: "Cryptographic evidence that a proposed state transition follows a protocol’s rules."
---

In a validity rollup, a prover builds evidence for a batch, and a settlement contract accepts the relevant state update only after verification. The proof can be much cheaper to verify than re-executing the batch. Data availability still determines whether participants can obtain the information needed to reconstruct the rollup state.

A validity proof lets a verifier check a result without re-executing the full batch. The proof establishes the rules encoded by its verifier, while [data availability](../data-availability/en.md) determines whether other participants can obtain the information needed to reconstruct state.

## Checking the transition through a proof

A validity proof verifies that a state transition follows an encoded rule set. For a rollup, the statement can tie a previous commitment, batch inputs, and an updated commitment together. The verifier checks the proof instead of repeating all of the original computation.

## What lies outside the statement

A proof establishes what the verifying program was built to check. It does not itself ensure that users can retrieve the batch contents, that the encoded rules match an application's intentions, or that no administrator can change verification rules. Each of those properties needs separate evidence.

## Checking a claim about a batch

A rollup publishes a claimed transition from one state to another and a proof. The verifier checks the proof against public inputs such as the state commitments. That check can establish the transition under the encoded rules without re-executing the entire batch in the base-chain contract.

## Further reading

- [Ethereum ZK-rollup guide](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
