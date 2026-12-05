---
term: "CEX (Centralized Exchange)"
topic: "defi"
definition: "A cryptocurrency exchange that is operated by a centralized company that acts as an intermediary. Examples include Coinbase, Binance, and Kraken. CEXs provide liquidity and user-friendly interfaces but require trust in the exchange operator."
---

A centralized exchange can match orders and update customer balances on its own systems. A blockchain transaction may occur separately when a customer deposits or withdraws crypto.

A trade on a CEX can update the exchange's internal balances without a public onchain transaction. A withdrawal to a [wallet](../../wallets-transactions/wallet/en.md) usually crosses that boundary, so an exchange trade ID and an onchain transaction hash identify different records.

## Trading on the operator's ledger

An exchange may credit a cryptocurrency deposit after a confirmation policy is met. Orders then match on the operator's systems, which update customer balances. A trade can change your balance immediately without producing an onchain transaction for each match. A withdrawal asks the operator to send funds to an external address.

## How to read liquidity and custody separately

An order book shows executable interest under the venue's trading rules. It does not demonstrate that customers can withdraw at all times. Deposit and withdrawal networks, custody arrangements, and access terms matter independently of how narrow a trading spread looks.

## Why a trade may have no blockchain transaction

You deposit a token to an exchange, trade it for a different token and then withdraw. The deposit and withdrawal may appear onchain, while the trade can be an update to balances in the exchange's own system. Access to those balances depends on the exchange's custody and withdrawal processes.

## Further reading

- [Coinbase Exchange documentation](https://docs.cdp.coinbase.com/exchange/introduction)
- [Coinbase deposit and withdrawal APIs](https://docs.cdp.coinbase.com/exchange/reference/exchangerestapi_postwithdrawcrypto)
