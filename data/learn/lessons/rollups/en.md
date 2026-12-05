---
title: Rollups and layer 2
objectives:
  - 'Trace sequencer, batch publication, and settlement'
  - Compare optimistic challenges with validity proofs
  - 'Separate proof validity, availability, and privacy'
---

Move execution while keeping a defined relationship to base-layer data and settlement.

## Execution happens outside the base layer

A rollup processes a sequence of transactions and computes a new state. It sends data and state commitments to a base-layer system according to its design. Batching can share overhead across many users. The important relationship is not simply that the system is faster, but how the base layer constrains accepted state and makes necessary reconstruction data available.

## An early acknowledgment is a limited promise

A sequencer can order requests and give users a quick response. That response can precede data publication and later settlement. Sequencer outages, censorship, and reordering are distinct concerns from invalid state acceptance. Some systems define forced inclusion or escape paths, but their details, timing, and practical usability must be inspected rather than assumed.

## Optimistic designs allow challenges

In an optimistic rollup, proposed results are accepted subject to a dispute mechanism and its conditions. Participants need access to data and a usable process for challenging invalid results. Withdrawal timing can reflect this dispute period. Fast liquidity bridges may offer an earlier payout through a separate service; that service’s promise does not remove the underlying settlement steps.

## Validity designs supply a proof

A validity rollup submits a proof that the proposed state transition followed defined rules. A verifier checks the proof instead of rerunning every step directly on the base layer. This can change settlement and withdrawal mechanics. A validity proof does not automatically make transaction contents private, ensure every user can access reconstruction data, or remove administrator and prover dependencies.

## Evaluate the deployed system

Ask where data is published, who can submit or challenge states, who upgrades contracts, and how users exit during an outage. A sidechain with its own validator set is not automatically a rollup. Two systems using the same proof category can have different operational maturity and trust assumptions. Examine the actual configuration and emergency powers, not only a category label.

```learn-demo
### A batch crosses several evidence boundaries

Conceptual rollup sequence. Timings, proof systems, and exit rules vary by deployment.

- L2 execution
- Batch data
- L1 verification
- User interpretation

### Sequence | A sequencer orders requests

The user receives an early response before later base-layer milestones.

L2 response

- Executed locally
- Not posted
- No acceptance yet
- Early acknowledgment

### Publish | Make reconstruction data available

A batch and commitment are published through the configured data path.

Data published

- Batch state
- Published
- Awaiting conditions
- More evidence

### Verify | Apply the settlement mechanism

A validity proof or optimistic dispute process constrains accepted state according to the design.

Verification boundary

- Committed state
- Available data
- Proof / challenge rules
- Mechanism matters

### Settle | Reach later settlement conditions

The base layer’s own settlement and any withdrawal conditions still matter.

Later settlement

- Accepted state
- Reconstructable
- Conditions completed
- Inspect exit rules
```

```learn-quiz
### Does a validity proof automatically make user data private?

- Yes, all rollup data is encrypted.
- Only if the sequencer is fast.
- No. Validity and privacy are separate properties.

The proof can attest correct execution while data remains public.

### Does a sequencer acknowledgment necessarily equal final L1 settlement?

- No. Data and settlement milestones can follow later.
- Yes, every response is final.
- Only for NFT transactions.

Name the layer and evidence for each status.

### What should be checked during a sequencer outage?

- Only the network’s token price.
- The deployed forced-inclusion or exit paths and their constraints.
- Whether the website still shows a green icon.

Liveness and escape mechanisms are specific to the system.
```

## Takeaway

Rollup security is a set of mechanisms connecting execution, data, verification, governance, and exit.

## Apply it

Explain why a rollup with a proof system can still have an important administrator or data-availability dependency.
