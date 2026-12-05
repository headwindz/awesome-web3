---
term: "Smart Contract Wallet"
topic: "wallets-transactions"
definition: "A blockchain account that uses smart contract code to decide how actions are authorized and executed."
---

A contract account can enforce a spending policy, such as requiring two signers or allowing recovery by guardians. Its security also depends on the contract and who can alter its configuration.

A contract wallet can enforce spending limits, accept multiple signers, or add recovery rules. On Ethereum, [ERC-4337](../account-abstraction-erc-4337/en.md) provides a way for users to submit wallet operations through bundlers, while the wallet contract still defines authorization.

## Code defines authorization

A smart contract wallet can require two owners to approve a call, let a key operate within a spending limit, or support account recovery. The signer submits evidence that the contract can verify. When the wallet executes a call, the contract's rules decide whether that evidence can authorize the movement of assets.

## Who can change the rules

A wallet that supports upgrades or modules can add behavior over time. Those features can fix bugs or make recovery easier, and their administrators may also gain meaningful control. Examine the owner policy, recovery mechanism, and upgrade authority together when trying to understand who can act for the account.

## Encoding approval rules in the wallet

A family wallet may require two signers for large payments and allow one signer to approve a small daily spend. The contract applies those rules when a request is executed. Recovery options, limits and upgrade permissions depend on the wallet's code and configuration.

## Further reading

- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
- [Ethereum account abstraction](https://ethereum.org/roadmap/account-abstraction/)
