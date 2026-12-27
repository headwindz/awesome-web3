---
term: "Double Spending"
topic: "security"
definition: "Double spending means trying to use the same funds for conflicting payments. Consensus determines which payment can become part of the accepted history."
---

A café and a bookshop each see a payment spending the same Bitcoin output. Each payment might look valid in isolation. Once one spends the output, the other can no longer use it on that history.

If a payer broadcasts two transactions that spend the same [UTXO](../../wallets-transactions/unspent-transaction-output-utxo/en.md), a node can see both, but a valid chain history can include at most one. A recipient waiting for confirmations is reducing the chance that its accepted payment disappears from the eventual history.

<SpendConflict />

## Why a ledger needs one accepted ordering

A Bitcoin output is available until a valid transaction consumes it. If a wallet signs two conflicting spends, both may be visible as pending to different observers. Only one can appear in a valid history. A node applying that history rejects any later attempt to use the consumed output again.

## When a recipient gains confidence

A pending notice can make a payment visible before the network resolves a conflict. Inclusion and subsequent confirmations give progressively stronger evidence on proof-of-work chains. An application should distinguish seeing a transaction from recognizing a settled payment under its own confirmation policy.

## Why two payments can conflict

Imagine two transactions both try to spend the same unspent output to different shops. Each might circulate before the conflict is resolved. In one valid history, only one can spend that output. Waiting for settlement gives a merchant more evidence about which transaction the network will recognize.

## Why a replacement may still pay the merchant

A Bitcoin wallet can replace a pending payment with a higher-fee transaction spending the same inputs. If the new outputs still pay the invoice address in full, the merchant can credit the confirmed replacement once. A settlement system should inspect outputs and the invoice status before treating a changed transaction ID as a lost sale.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
