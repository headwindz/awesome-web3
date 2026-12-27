---
term: "Mainnet"
topic: "networks-scaling"
definition: "Mainnet is the live network where transactions change actual balances and applications manage real assets."
---

A rehearsal deployment and a live deployment use identical code. The first sale on mainnet still starts from the live contract’s own inventory. Rehearsal orders stay in the test environment.

A wallet can display the same account address on a mainnet and a [testnet](../testnet/en.md). The networks track balances independently. A payment with economic value must be sent on the network the recipient actually uses.

<Network />

## Identifying the live environment

Mainnet is the production network whose transactions and balances applications treat as real for that chain. A test network may use similar software and the same address format, while keeping separate accounts and state. Selecting the wrong network changes where a transaction can be included.

## What changes when moving from testnet

A deployment needs its own contract addresses and configuration on the production network. Test data and test balances do not carry over. Production fees, external dependencies, and permissions can also differ. Verify which deployment and chain an interface is using before reading its results.

## Why a wallet can show two different balances

A developer receives test ETH on a test network and then selects mainnet in their wallet. The same address can now show a different balance because mainnet has a separate ledger. Tokens on mainnet are used for live activity, so review the selected network before signing.

## Verifying a production deployment

A release team records the expected chain ID, deployment transaction and contract address. After switching the application to production, it reads the code and a known configuration value at that address. This catches a common mismatch where the wallet points to mainnet but a backend service still reads test data.

## Further reading

- [Ethereum networks](https://ethereum.org/developers/docs/networks/)
- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIPS/eip-155)
