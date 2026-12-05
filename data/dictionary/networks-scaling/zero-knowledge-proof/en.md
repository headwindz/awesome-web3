---
term: "Zero-Knowledge Proof"
topic: "networks-scaling"
definition: "A cryptographic proof of a statement that reveals no additional information about the secret used to prove it."
---

A verifier can check a statement about a hidden input without learning that input. In a ZK-rollup, the proof can validate a state transition while the transaction data itself still remains public.

A zero-knowledge proof can establish a claim, such as knowledge of a value satisfying a rule, while hiding the secret used to prove it. [Validity rollups](../zk-rollup-validity-rollup/en.md) use proofs to establish correct execution, but the rollup can still publish transaction data.

## What a proof can establish

Picture a verifier checking a statement about a computation using specified public inputs. A prover supplies a proof and can keep the private witness hidden in a zero-knowledge scheme. The verifier learns that the defined statement holds, subject to the proof system's assumptions.

## Where privacy depends on system design

A rollup can use a proof to establish correct execution while publishing transaction data for availability. Public inputs and other published records can expose activity even when the proof has a zero-knowledge property. Ask what the statement reveals and what the surrounding protocol publishes.

## Showing a condition without exposing the value

Imagine proving you are above an age threshold using an authenticated birth date that stays private. The verifier learns the condition holds under the proof and credential rules. The result depends on how the birth date was authenticated and what the proof actually checked.

## Further reading

- [Ethereum zero-knowledge proofs](https://ethereum.org/latest/privacy-apps-on-ethereum/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
