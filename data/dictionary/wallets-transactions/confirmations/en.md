---
term: "Confirmations"
topic: "wallets-transactions"
definition: "Confirmations measure how far a transaction sits inside the accepted chain. Bitcoin counts its containing block first and adds one for each block built on top."
aliases: ["Confirmation"]
---

A shop wants three confirmations. After a Bitcoin payment first appears in a block, the shop waits for two more blocks on that branch. The first block already counted.

In Bitcoin, inclusion gives a transaction one confirmation. Each later block on the same branch adds one. Some services require a minimum count before crediting a deposit. A reorganization can lower the count or remove the transaction’s inclusion entirely. Finality rules and explorer conventions vary by network.

<ConfirmationCount />

## Counting from the inclusion block

If the payment first appears at height 800, count one at 800, two at 801 and three at 802. The shop can now apply its policy as long as the original block remains on the accepted branch.

## Applying the count to a payment policy

An exchange can wait for additional confirmations before crediting an incoming payment because its risk depends on whether the payment remains in history. Different chains offer different settlement evidence. A proof-of-stake network may mark a checkpoint as [finalized](../../blockchain-basics/finality/en.md) independently of a simple count, so verify which signal the wallet or exchange is using.

## Estimating a waiting time

A Bitcoin merchant requires six confirmations. Once the payment has one, five further blocks remain. At a target interval of ten minutes the expected additional wait is about fifty minutes. Block arrivals vary, so a checkout page can show the remaining count alongside an estimate and update both when the tip changes.

## Further reading

- [Bitcoin developer guide to payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
