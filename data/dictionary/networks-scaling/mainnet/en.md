---
term: "Mainnet"
topic: "networks-scaling"
definition: "The primary, production-ready blockchain network where actual transactions occur and have real value. Mainnet is distinguished from testnets, which are used for development and testing with worthless tokens."
---

A compatible testnet may accept the same transaction format and show the same-looking address as mainnet, but carries its own state. Check the network and chain ID before interpreting a transaction or balance.

A wallet can display the same account address on a mainnet and a [testnet](../testnet/en.md). The networks track balances independently. A payment with economic value must be sent on the network the recipient actually uses.

## Identifying the live environment

Mainnet is the production network whose transactions and balances applications treat as real for that chain. A test network may use similar software and the same address format, while keeping separate accounts and state. Selecting the wrong network changes where a transaction can be included.

## What changes when moving from testnet

A deployment needs its own contract addresses and configuration on the production network. Test data and test balances do not carry over. Production fees, external dependencies, and permissions can also differ. Verify which deployment and chain an interface is using before reading its results.

## Why a wallet can show two different balances

A developer receives test ETH on a test network and then selects mainnet in their wallet. The same address can now show a different balance because mainnet has a separate ledger. Tokens on mainnet are used for live activity, so review the selected network before signing.

## Further reading

- [Ethereum networks](https://ethereum.org/developers/docs/networks/)
- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIPS/eip-155)
