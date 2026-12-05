---
term: "Confirmations"
topic: "wallets-transactions"
definition: "An explorer count that shows how deep a transaction’s block is in the current chain."
aliases: ["Confirmation"]
---

In Bitcoin, inclusion gives a transaction one confirmation. Each later block on the same branch adds one. Some services require a minimum count before crediting a deposit. A reorganization can lower the count or remove the transaction’s inclusion entirely. Finality rules and explorer conventions vary by network.

## Counting from the inclusion block

A payment appears at block 800, and the current tip on that branch is 805. Counting the inclusion block gives six confirmations. The inclusion block contributes one and each of its five successors adds another. If a competing branch replaces that block, the count can change and the original transaction may need to be included again.

## Applying the count to a payment policy

An exchange can wait for additional confirmations before crediting an incoming payment because its risk depends on whether the payment remains in history. Different chains offer different settlement evidence. A proof-of-stake network may mark a checkpoint as [finalized](../../blockchain-basics/finality/en.md) independently of a simple count, so verify which signal the wallet or exchange is using.

## Further reading

- [Bitcoin developer guide to payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
