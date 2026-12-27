---
term: "Smart Contract Wallet"
topic: "wallets-transactions"
definition: "A smart contract wallet uses code to decide which operations to authorize, allowing features such as spending limits or recovery by trusted contacts."
---

A family wallet allows one signature for groceries and requires two for larger payments. A contract can check the amount and choose the applicable approval rule each time.

A contract wallet can enforce spending limits, accept multiple signers, or add recovery rules. On Ethereum, [ERC-4337](../account-abstraction-erc-4337/en.md) provides a way for users to submit wallet operations through bundlers, while the wallet contract still defines authorization.

<WalletPolicy />

## Code defines authorization

A smart contract wallet can require two owners to approve a call, let a key operate within a spending limit, or support account recovery. The signer submits evidence that the contract can verify. When the wallet executes a call, the contract's rules decide whether that evidence can authorize the movement of assets.

## Who can change the rules

A wallet that supports upgrades or modules can add behavior over time. Those features can fix bugs or make recovery easier, and their administrators may also gain meaningful control. Examine the owner policy, recovery mechanism, and upgrade authority together when trying to understand who can act for the account.

## Encoding approval rules in the wallet

A family wallet may require two signers for large payments and allow one signer to approve a small daily spend. The contract applies those rules when a request is executed. Recovery options, limits and upgrade permissions depend on the wallet's code and configuration.

## Limiting a game session

A wallet can grant a temporary session key permission to call a game’s move function until midnight. The wallet validates the target, function and expiry on each request. A purchase through the same game may require a separate owner signature. Verify which calls the session covers before enabling unattended play.

## Further reading

- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
- [Ethereum account abstraction](https://ethereum.org/roadmap/account-abstraction/)
- [ERC-4337 session keys and delegation](https://docs.erc4337.io/smart-accounts/session-keys-and-delegation.html)
