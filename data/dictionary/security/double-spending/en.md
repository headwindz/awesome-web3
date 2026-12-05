---
term: "Double Spending"
topic: "security"
definition: "An attempt to spend the same funds in two conflicting transactions."
---

Two transactions may try to spend the same Bitcoin output. A valid chain can contain only one spend. The recipient's confidence grows as more work accumulates after inclusion.

If a payer broadcasts two transactions that spend the same [UTXO](../../wallets-transactions/unspent-transaction-output-utxo/en.md), a node can see both, but a valid chain history can include at most one. A recipient waiting for confirmations is reducing the chance that its accepted payment disappears from the eventual history.

## Why a ledger needs one accepted ordering

A Bitcoin output is available until a valid transaction consumes it. If a wallet signs two conflicting spends, both may be visible as pending to different observers. Only one can appear in a valid history. A node applying that history rejects any later attempt to use the consumed output again.

## When a recipient gains confidence

A pending notice can make a payment visible before the network resolves a conflict. Inclusion and subsequent confirmations give progressively stronger evidence on proof-of-work chains. An application should distinguish seeing a transaction from recognizing a settled payment under its own confirmation policy.

## Why two payments can conflict

Imagine two transactions both try to spend the same unspent output to different shops. Each might circulate before the conflict is resolved. In one valid history, only one can spend that output. Waiting for settlement gives a merchant more evidence about which transaction the network will recognize.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
