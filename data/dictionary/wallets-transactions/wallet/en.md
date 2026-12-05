---
term: "Wallet"
topic: "wallets-transactions"
definition: "Software, hardware, or a service that lets someone view blockchain assets and authorize actions from an account."
---

An Ethereum wallet presents onchain balances and lets users authorize actions from one or more accounts. Different wallets handle custody and recovery through individual keys, provider accounts, or programmable rules.

A wallet can display balances by reading the chain and authorize a transfer by signing data. The assets are recorded by the chain or token contract, while access depends on the wallet's keys or [contract rules](../smart-contract-wallet/en.md).

## A wallet manages authority over ledger entries

A wallet checks chain data to calculate balances and uses a signer to authorize a requested operation. In Bitcoin, that balance reflects outputs it can spend. On Ethereum, balances may come from native account state or from token contracts. An interface can display all three without keeping copies of the assets inside the application.

## From an address to a receipt

A typical payment flow asks you to select a chain and recipient, review the fee and action, sign, and broadcast. The resulting hash tracks the submitted operation. A wallet can then look for inclusion and status. Balance display, signing, broadcasting, and chain verification can each be handled by different software.

## What comes back after a restore

A phone wallet is deleted, then restored from valid recovery information in compatible software. The wallet reconstructs or regains access to its signing ability and queries the chain for the current balance. The chain still holds the account and asset records throughout the process.

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
