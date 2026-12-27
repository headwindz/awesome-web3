---
term: "Reorg (Reorganization)"
topic: "security"
definition: "A chain reorganization replaces previously accepted blocks when nodes switch branches. A payment in a displaced block can lose confirmations."
---

Your receipt first shows block 50 and later block 52. If the original block lost its place and the payment was included again, the same transaction can have a new block number.

A transaction included on a branch that loses a reorg may return to a pending pool or become invalid if its inputs were spent on the winning branch. More [confirmations](../../wallets-transactions/confirmations/en.md) generally reduce exposure to short reorgs in a proof-of-work system.

<ConfirmationCount />

## What changes when a node switches branches

A node finds the common ancestor, removes the effects of the departing blocks, and applies the selected branch under its rules. A transaction from the old branch may appear in the new one, remain pending, or conflict with a different transaction already included there.

## Handling records that came from an old block

An indexer can store block hashes along with the events it processed. If the chosen branch changes, those relationships let it undo or reconcile records from orphaned blocks. Apps with irreversible actions can wait for stronger settlement evidence before acting on a newly observed event.

## Why an included transaction can become pending again

Two branches can briefly include different blocks at the same height. If a node switches branches, a transaction that appeared only in the discarded block leaves the chosen history. It may be included again if still valid, or remain absent if the winning branch contains a conflicting spend.

## Correcting an index without paying twice

A payment appears in block A and triggers a pending credit. After a reorg the same transaction lands in block B. Remove the old block association, attach the new one and restart the confirmation count. Keeping a separate invoice identifier prevents the second observation from triggering a second shipment.

## Further reading

- [Bitcoin developer guide to blockchains](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
