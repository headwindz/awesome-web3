---
term: "Fault Proof"
topic: "networks-scaling"
definition: "A fault proof lets a challenger show that a proposed rollup result violates the execution rules so the settlement system can reject it."
aliases: ["Fraud Proof"]
---

Two computers replay a batch and disagree on the final balance. A dispute process can narrow the disagreement to the first step where their results diverge, making that step practical to check.

A verifier can reconstruct disputed execution to show that a posted result violates the rollup's rules. A fault proof requires a challenge mechanism and access to enough underlying [transaction data](../data-availability/en.md) to establish the fault.

<DisputeSteps />

## What gets disputed

A fault-proof system lets a participant challenge a claim about rollup execution. Designs can narrow a disagreement until the settlement system can adjudicate the relevant step. The applicable contracts define who can participate, what evidence they need, and when they must act.

## What correct operation depends on

A challenger needs the right data and a route to submit evidence in time. A proof system's presence is one part of the design. Availability, permissions, and dispute deadlines determine how it protects a live deployment.

## How a disputed result is checked

Suppose a rollup posts a claimed state that disagrees with what a verifier computes from the published batch. During the permitted period, a challenger can start a dispute. The fault-proof system resolves the disputed computation under its own rules, with the posted claim's acceptance depending on that outcome.

## Narrowing a dispute in three rounds

Consider a simplified trace of eight steps. Both sides agree after step four, disagree after six and agree after five. That isolates the transition from five to six. A judge needs the agreed starting state, the instruction and its inputs to check the disputed result. Actual dispute games also specify deadlines for each move.

## Further reading

- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
