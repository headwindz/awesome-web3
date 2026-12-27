---
term: "Wallet"
topic: "wallets-transactions"
definition: "A crypto wallet helps you manage accounts, check balances and authorize transactions. The blockchain keeps the record of your assets."
---

Two wallet apps show the same 3 ETH after you restore an account. You still have 3 ETH in total. Both apps are reading the same address on the same network.

A wallet can display balances by reading the chain and authorize a transfer by signing data. The assets are recorded by the chain or token contract, while access depends on the wallet's keys or [contract rules](../smart-contract-wallet/en.md).

<WalletView />

## A wallet manages authority over ledger entries

A wallet checks chain data to calculate balances and uses a signer to authorize a requested operation. In Bitcoin, that balance reflects outputs it can spend. On Ethereum, balances may come from native account state or from token contracts. An interface can display all three without keeping copies of the assets inside the application.

## From an address to a receipt

A typical payment flow asks you to select a chain and recipient, review the fee and action, sign, and broadcast. The resulting hash tracks the submitted operation. A wallet can then look for inclusion and status. Balance display, signing, broadcasting, and chain verification can each be handled by different software.

## What comes back after a restore

A phone wallet is deleted, then restored from valid recovery information in compatible software. The wallet reconstructs or regains access to its signing ability and queries the chain for the current balance. The chain still holds the account and asset records throughout the process.

## Why a watch-only balance is visible

A bookkeeper imports a public address into a watch-only wallet. The app queries transaction history and prepares an unsigned payment for review. An authorized signer must approve it on a separate device before broadcast. This separation lets staff reconcile accounts without receiving the treasury’s signing credentials.

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
