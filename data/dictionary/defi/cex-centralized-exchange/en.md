---
term: "CEX (Centralized Exchange)"
topic: "defi"
definition: "A centralized exchange (CEX) runs a trading venue and keeps an internal ledger of customer balances. A trade can settle there without a blockchain transfer."
---

You buy half a coin and see the balance immediately. The exchange can update two customer accounts in its own database. A later withdrawal to your wallet is when you might first see a public transfer.

A trade on a CEX can update the exchange's internal balances without a public onchain transaction. A withdrawal to a [wallet](../../wallets-transactions/wallet/en.md) usually crosses that boundary, so an exchange trade ID and an onchain transaction hash identify different records.

<Custody />

## Trading on the operator's ledger

An exchange may credit a cryptocurrency deposit after a confirmation policy is met. Orders then match on the operator's systems, which update customer balances. A trade can change your balance immediately without producing an onchain transaction for each match. A withdrawal asks the operator to send funds to an external address.

## How to read liquidity and custody separately

An order book shows executable interest under the venue's trading rules. It does not demonstrate that customers can withdraw at all times. Deposit and withdrawal networks, custody arrangements, and access terms matter independently of how narrow a trading spread looks.

## Why a trade may have no blockchain transaction

You deposit a token to an exchange, trade it for a different token and then withdraw. The deposit and withdrawal may appear onchain, while the trade can be an update to balances in the exchange's own system. Access to those balances depends on the exchange's custody and withdrawal processes.

## Tracking a withdrawal after a timeout

An exchange API may accept a withdrawal before the client loses its connection. Save the request identifier and query the withdrawal record before retrying. Where the API supports an idempotency key, reusing that key for the same request lets the exchange recognize a duplicate. The network transaction hash can arrive later.

## Further reading

- [Coinbase Exchange documentation](https://docs.cdp.coinbase.com/exchange/introduction)
- [Coinbase deposit and withdrawal APIs](https://docs.cdp.coinbase.com/exchange/reference/exchangerestapi_postwithdrawcrypto)
