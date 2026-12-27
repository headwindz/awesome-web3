---
term: "Bitcoin (BTC)"
topic: "blockchain-basics"
definition: "Bitcoin is a payment network where anyone can check the ledger. Its native currency, bitcoin (BTC), moves between users without a central clearinghouse."
aliases: ["BTC"]
---

A book costs 100,000 satoshis. If your wallet spends a single 120,000-satoshi output and pays a 500-satoshi fee, it sends 19,500 back to you as change. Why spend the whole 120,000?

Bitcoin records spendable amounts as [unspent transaction outputs](../../wallets-transactions/unspent-transaction-output-utxo/en.md). Each one must be spent in full. Your wallet creates two new outputs worth 119,500 satoshis together, one for the bookstore and one for you. One bitcoin contains 100 million satoshis.

<ChangeOutput />

## What happens when you pay someone

Your wallet signs the payment and sends it to nearby nodes. They can relay it to a miner who includes it in a block. Full nodes independently check that the input was still available, that the signature authorizes the payment and that the outputs do not exceed the input.

## What confirmations tell a recipient

The first accepted block containing a transaction gives it one confirmation in the usual Bitcoin count. Each successor on the same branch adds another. Waiting for more confirmations raises confidence because replacing that history requires more accumulated work. A wallet balance, a pending notification, and a confirmed payment therefore describe distinct stages of a transfer.

## Matching the payment to an invoice

The bookstore checks which output pays its address. Adding up all outputs would credit the customer for the 19,500 satoshis returned as change. If the store later spends the payment, its wallet identifies the exact output by the original transaction ID and its position in that transaction.

## Settling several invoices together

A payroll wallet can spend one 100,000 satoshi output to pay two contractors 30,000 each. With a 600 satoshi fee, it sends 39,400 back to itself as change. Both contractors receive the same transaction ID. Each records the index of their own output so the accounts team can reconcile the payments separately.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin payment processing and confirmation counts](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin outputs and transaction identifiers](https://developer.bitcoin.org/devguide/transactions.html)
