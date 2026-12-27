---
term: "Account Abstraction (ERC-4337)"
topic: "wallets-transactions"
definition: "Account abstraction lets wallets program how they authorize and pay for operations. ERC-4337 supports features such as sponsored fees and batched actions."
---

A new user sends a token without owning ETH. In an ERC-4337 flow a sponsor can cover the gas through a paymaster. Someone still pays the network even when the user sees a zero fee.

Say a wallet wants to sponsor a user's first transaction. In ERC-4337, the wallet produces a signed user operation, a bundler submits it to the EntryPoint contract, and a paymaster can cover the fee if its rules permit. A [smart contract wallet](../smart-contract-wallet/en.md) can also define its own authorization or recovery rules.

<WalletPolicy />

## From a signed request to execution

A wallet prepares a UserOperation, which describes an action and the data the account uses to authorize it. A bundler can package several operations into an Ethereum transaction that calls the EntryPoint contract. The EntryPoint coordinates validation and execution. A paymaster can agree to cover fees under its own rules, which is how some apps sponsor a user's initial interaction.

## What the account can customize

A smart account can define how it recognizes valid authorization, such as multiple signers or a constrained session key. Recovery and spending limits depend on the account's implementation. To understand a wallet's behavior, identify its validation rules and upgrade permissions as well as the bundler or paymaster it uses.

## Following a smart account request to Ethereum

A wallet prepares a UserOperation for its smart account. A bundler groups it with operations from other users and submits a transaction to an EntryPoint contract. The account validates its authorization, and a paymaster may sponsor charges if the operation meets its policy.

## How it works

1. **Build a user operation**: The wallet prepares the action and supplies authorization.
2. **Submit a bundle**: A bundler includes the operation in a transaction to EntryPoint.
3. **Validate and execute**: EntryPoint coordinates wallet validation, fee payment, and execution.

## Tracing a sponsored action

A game sponsors a player’s first move through a paymaster. A bundler includes that request alongside others in a transaction to EntryPoint. The shared transaction can succeed while one player’s operation fails. Look up the UserOperation hash and its individual success flag before crediting the move.

## Further reading

- [ERC-4337 specification](https://eips.ethereum.org/EIPS/eip-4337)
- [EIP-7702 delegation specification](https://eips.ethereum.org/EIPS/eip-7702)
- [Ethereum account abstraction](https://ethereum.org/roadmap/account-abstraction/)
