---
term: "Zero-Knowledge Proof"
topic: "networks-scaling"
definition: "A zero-knowledge proof lets someone demonstrate that a statement holds while keeping the private evidence behind it secret."
---

Imagine proving that a ticket belongs to the set of valid tickets while keeping its serial number private. The verifier learns that the membership test passed. What stays hidden depends on the statement and public inputs.

A zero-knowledge proof can establish a claim, such as knowledge of a value satisfying a rule, while hiding the secret used to prove it. [Validity rollups](../zk-rollup-validity-rollup/en.md) use proofs to establish correct execution, but the rollup can still publish transaction data.

<Ticket />

## What a proof can establish

Picture a verifier checking a statement about a computation using specified public inputs. A prover supplies a proof and can keep the private witness hidden in a zero-knowledge scheme. The verifier learns that the defined statement holds, subject to the proof system's assumptions.

## Where privacy depends on system design

A rollup can use a proof to establish correct execution while publishing transaction data for availability. Public inputs and other published records can expose activity even when the proof has a zero-knowledge property. Ask what the statement reveals and what the surrounding protocol publishes.

## Showing a condition without exposing the value

Imagine proving you are above an age threshold using an authenticated birth date that stays private. The verifier learns the condition holds under the proof and credential rules. The result depends on how the birth date was authenticated and what the proof actually checked.

## Proving eligibility once

A claim system can ask for proof that a credential belongs to an eligible set. The proof also binds a public one-use identifier to that credential and campaign. The contract records used identifiers to reject repeats. A public receiving address can still link the claim to other activity, so privacy depends on which fields are exposed.

## Further reading

- [Ethereum zero-knowledge proofs](https://ethereum.org/latest/privacy-apps-on-ethereum/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [Semaphore group membership and double signaling](https://docs.semaphore.pse.dev/V3/faq)
