---
term: "Sequencer"
topic: "networks-scaling"
definition: "A sequencer orders transactions for a rollup and can give users an early indication of how their transactions executed."
aliases: ["Rollup Sequencer"]
---

Two people request seat A1. A sequencer puts one request first. The ticket contract then applies its own rules to that order and decides whether either request succeeds.

A sequencer can give users fast feedback about transaction order before the base chain accepts the batch. What happens if it stalls or censors a user depends on the [rollup](../rollup/en.md)'s fallback and forced-inclusion rules.

<TransactionOrder />

## Where ordering enters a rollup

A sequencer receives transactions and chooses an execution order within the protocol's constraints. It can give users a quick indication that a transaction made it into a proposed sequence. The rollup then publishes data or commitments through its settlement process.

## What an outage reveals

The effect of a sequencer outage depends on whether users can submit through an alternate path and how that path is enforced. Check how forced inclusion works and what information remains available. A sequencer receipt is evidence of a stage in processing and can precede stronger settlement evidence.

## What a quick acknowledgement means

When a rollup sequencer accepts your transaction, the app may show a result shortly after ordering. The batch and its commitments can reach layer 1 later. The acknowledgement is useful for progress, and its guarantees depend on the rollup's rules for confirmation, settlement and fallback submission.

## Two buyers and one remaining ticket

Both buyers simulate a successful purchase against the same starting state. The sequencer orders one transaction first. That call reduces inventory to zero, so the next call fails its stock check. A ticket app should wait for execution results before sending confirmations to buyers who received successful previews.

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack rollup node specification](https://specs.optimism.io/protocol/rollup-node.html)
