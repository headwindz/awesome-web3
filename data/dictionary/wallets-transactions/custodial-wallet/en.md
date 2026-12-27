---
term: "Custodial Wallet"
topic: "wallets-transactions"
definition: "A custodial wallet puts a provider in charge of the signing keys. Customers request withdrawals through their accounts with the provider."
---

You reset an exchange password and regain access to your balance. The service can do this because it controls the signing process and decides which authenticated customer can request a withdrawal.

With a custodial account, your login authorizes a request to the provider. The provider uses the [private key](../private-key/en.md) to authorize an onchain withdrawal. Account recovery and withdrawal availability therefore depend on that provider's processes.

<Custody />

## Why a balance can move without an onchain transaction

A custodian can credit two customers on its own ledger when they transfer value inside the service. The customer sees account entries while the custodian controls the keys used when money is deposited or withdrawn onchain. One public address can hold funds that the service accounts for on behalf of many customers.

## Where recovery and withdrawal happen

The service can offer password resets or account recovery because it controls the signing mechanism. An authorized sign-in is a request to the service, which can apply withdrawal reviews or network restrictions before signing. Checking the service's withdrawal terms and the selected network tells you what a displayed balance can actually do.

## Who can authorize an onchain withdrawal?

An exchange customer sees a token balance after depositing funds. When they request a withdrawal, the exchange controls the keys needed to sign the transfer and can apply processing rules. The balance in the customer account represents a claim handled by the exchange's systems.

## Reconciling a pooled deposit address

A custodian may collect payments for several customers at one address and distinguish them by a memo on networks that support it. The chain can confirm receipt even if a missing memo prevents automatic credit. Support staff can use the network, amount and transaction identifier to investigate the unmatched deposit.

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Choosing a Bitcoin wallet](https://bitcoin.org/en/choose-your-wallet)
- [Coinbase destination tags and memos](https://help.coinbase.com/en/coinbase/trading-and-funding/sending-or-receiving-cryptocurrency/destination-tag-memo-faq)
