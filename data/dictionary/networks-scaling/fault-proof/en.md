---
term: "Fault Proof"
topic: "networks-scaling"
definition: "A proof mechanism that lets participants contest an incorrect claim about a rollup’s state or execution."
aliases: ["Fraud Proof"]
---

An optimistic rollup accepts claims subject to a dispute process. The OP Stack’s dispute game can narrow a disagreement to a particular step that is checked against the protocol’s rules. A successful challenge prevents the disputed claim from supporting settlement under the applicable rules.

A verifier can reconstruct disputed execution to show that a posted result violates the rollup's rules. A fault proof requires a challenge mechanism and access to enough underlying [transaction data](../data-availability/en.md) to establish the fault.

## What gets disputed

A fault-proof system lets a participant challenge a claim about rollup execution. Designs can narrow a disagreement until the settlement system can adjudicate the relevant step. The applicable contracts define who can participate, what evidence they need, and when they must act.

## What correct operation depends on

A challenger needs the right data and a route to submit evidence in time. A proof system's presence is one part of the design. Availability, permissions, and dispute deadlines determine how it protects a live deployment.

## How a disputed result is checked

Suppose a rollup posts a claimed state that disagrees with what a verifier computes from the published batch. During the permitted period, a challenger can start a dispute. The fault-proof system resolves the disputed computation under its own rules, with the posted claim's acceptance depending on that outcome.

## Further reading

- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
