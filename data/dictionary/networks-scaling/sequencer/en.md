---
term: "Sequencer"
topic: "networks-scaling"
definition: "A rollup component that accepts and orders transactions into Layer 2 blocks."
aliases: ["Rollup Sequencer"]
---

A sequencer can offer a preliminary confirmation before the data that backs its block is recorded on Layer 1. In the OP Stack, nodes distinguish sequencer-provided unsafe blocks from blocks backed by canonical Layer 1 data and blocks backed by finalized Layer 1 data. Design details and forced-inclusion options vary by rollup.

A sequencer can give users fast feedback about transaction order before the base chain accepts the batch. What happens if it stalls or censors a user depends on the [rollup](../rollup/en.md)'s fallback and forced-inclusion rules.

## Where ordering enters a rollup

A sequencer receives transactions and chooses an execution order within the protocol's constraints. It can give users a quick indication that a transaction made it into a proposed sequence. The rollup then publishes data or commitments through its settlement process.

## What an outage reveals

The effect of a sequencer outage depends on whether users can submit through an alternate path and how that path is enforced. Check how forced inclusion works and what information remains available. A sequencer receipt is evidence of a stage in processing and can precede stronger settlement evidence.

## What a quick acknowledgement means

When a rollup sequencer accepts your transaction, the app may show a result shortly after ordering. The batch and its commitments can reach layer 1 later. The acknowledgement is useful for progress, and its guarantees depend on the rollup's rules for confirmation, settlement and fallback submission.

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack rollup node specification](https://specs.optimism.io/protocol/rollup-node.html)
