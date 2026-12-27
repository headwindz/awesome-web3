---
term: "Non-Custodial Wallet"
topic: "wallets-transactions"
definition: "A non-custodial wallet leaves control of transaction authorization with the user. Recovery depends on the keys or recovery rules the user has set up."
---

A wallet company shuts down. A user with a compatible backup can still authorize payments through another app because the company’s server never had to approve each transfer.

When using a non-custodial wallet, recovery depends on the wallet's setup, such as a [seed phrase](../seed-phrase/en.md), a hardware signer, or smart contract recovery rules. The application can stop operating without necessarily removing the user's ability to access the account elsewhere.

<WalletView />

## How to tell who can authorize an action

A self-custody wallet puts the decisive signing authority with the user or the signers they designate. The interface can still use hosted services to display balances or broadcast. If the interface shuts down, continued access depends on whether the relevant keys or account recovery mechanism work with another way to reach the chain.

## Recovery follows the account design

A conventional wallet may restore access from a recovery phrase and the appropriate derivation rules. A smart contract wallet might instead use guardians, multiple signers, or a custom recovery process. Those arrangements can give the user control in different ways. Identify who can replace a signer and what powers, if any, a remote provider retains.

## Moving to compatible wallet software

A user can recover a self-custodied account in compatible software if they have the required key material and account settings. The blockchain record remains at the same address. A smart account may use other recovery mechanisms, so the backup procedure depends on the wallet design.

## Testing independence from a wallet vendor

A mobile wallet might rely on one company for balance queries while signing locally. A service outage can hide balances without changing control. Determine whether a compatible client can locate the same public address and submit a signed transaction through a different provider. Contract accounts may also depend on recovery or relay services.

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
