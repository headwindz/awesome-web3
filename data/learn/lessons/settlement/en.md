---
title: 'Pending, included, and finalized'
objectives:
  - 'Distinguish pending, inclusion, and finality'
  - Explain reorganization risk
  - Compare confirmation depth with checkpoint finality
---

Decide what has actually happened before treating a payment as settled.

## Pending describes an observation

A pending transaction has been seen but is not yet included in the relevant accepted history. Different nodes may know different requests. A pending label in a wallet is not a reservation of coins recognized by all participants. A request can be dropped, replaced, delayed, or rejected. It may never become an accepted state change.

## Included adds a block-level result

Once included, a receipt and block identify the execution result. A successful result means the operation followed the contract or account rules at that position in the block. Inclusion can still be temporary if the block is displaced during a chain reorganization. A business accepting payment needs to decide how much uncertainty it is willing to tolerate for that particular transaction.

## Finality depends on the network

Bitcoin is commonly interpreted through accumulating proof of work and confirmation depth, which changes the difficulty of replacing history rather than creating an absolute mathematical impossibility. Ethereum’s proof-of-stake system also has checkpoint finality under its voting and security assumptions. The words “six confirmations” and “finalized” do not express one universal rule across chains.

## A reorganization changes accepted history

Nodes can replace a short recent branch with a competing branch selected by the protocol. A previously observed transaction may reappear in another block or return to a pending state. Applications must handle this possibility. A transaction receipt should be interpreted with its block context and network status, especially when value is large or an external action is difficult to reverse.

## Layered settlement adds more milestones

A rollup may offer an early sequencer acknowledgment before its batch is published or accepted on the base layer. A withdrawal may involve an additional challenge or proof process. A fast interface response can be useful, but it is not identical to every later security milestone. Ask which layer accepted the action and what evidence is still outstanding.

```learn-demo
### Watch the confidence boundary move

Conceptual stages, not real timing or a promise about confirmations required.

- Request
- Observed block
- Later history
- Evidence

### Pending | A node sees the request

There is no inclusion evidence yet.

Not settled

- Pending
- None
- None
- Local observation

### Include | A block records success

The result exists in an observed block, but this recent history may still be replaced.

Included

- Success
- Block A
- No later block
- Receipt in A

### Reorg | A competing branch replaces A

The request must be tracked again. A receipt from A alone is no longer sufficient for canonical inclusion.

Reorganized

- Recheck
- Block B replaces A
- New branch
- Old receipt displaced

### Finalize | Reach the network’s later milestone

In this Ethereum-style illustration, checkpoint finality is a separate event from execution. It does not execute the payment a second time.

Finalized

- Included again
- Accepted block
- Checkpoint finalized
- Later settlement evidence
```

```learn-quiz
### Does a pending label guarantee eventual inclusion?

- Yes, within the next block.
- No. The request may be delayed, replaced, or dropped.
- Yes, once any app shows a hash.

Pending is an observation, not a settlement guarantee.

### Does finality charge the same transfer again?

- Yes, once per validator.
- Only when the recipient changes apps.
- No. It is a later confidence milestone.

Execution and settlement evidence are distinct.

### Can a rollup’s fast acknowledgment precede base-layer settlement?

- No, every layer settles simultaneously.
- Only for zero-value transactions.
- Yes. Identify which layer has accepted the action.

Layered systems expose multiple milestones.
```

## Takeaway

Name the evidence and the layer. A status label is useful only when its security meaning is understood.

## Apply it

Design the status labels for a payment receipt without implying that a sequencer acknowledgment is final base-layer settlement.
