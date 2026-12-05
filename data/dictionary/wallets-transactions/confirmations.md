---
term: "Confirmations"
topic: "wallets-transactions"
definition: "An explorer count that shows how deep a transaction’s block is in the current chain."
aliases: ["Confirmation"]
---

In Bitcoin, inclusion gives a transaction one confirmation. Each later block on the same branch adds one. Some services require a minimum count before crediting a deposit. A reorganization can lower the count or remove the transaction’s inclusion entirely. Finality rules and explorer conventions vary by network.

If a payment is included in a block and two blocks are added on top of it, some explorers report three confirmations by counting the inclusion block. Confirmation depth strengthens confidence, while explicit [finality](../blockchain-basics/finality.md) depends on the chain's protocol.

## Counting from the inclusion block

If a Bitcoin payment appears at height 100 and the current accepted tip is height 102, the usual explorer display is three confirmations. Its own block counts as the first and each successor adds one. If a competing branch replaces that block, the count can change and the original transaction may need to be included again.

## Applying the count to a payment policy

An exchange can wait for additional confirmations before crediting an incoming payment because its risk depends on whether the payment remains in history. Different chains offer different settlement evidence. A proof-of-stake network may mark a checkpoint as finalized independently of a simple count, so verify which signal the wallet or exchange is using.

## Further reading

- [Bitcoin developer guide to payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
