---
term: "Faucet"
topic: "wallets-transactions"
definition: "A faucet gives out small amounts of tokens, commonly so developers can pay testnet fees while trying an application."
---

A test wallet has tokens but cannot transfer them because it lacks the test network’s fee asset. A faucet can supply a small amount so the first transaction can run.

A developer can request test ETH from a faucet to try a deployment on a [testnet](../../networks-scaling/testnet/en.md). The funds pay fees in that test environment. A request limit helps prevent one person from draining the faucet.

<Network />

## Why developers need test balances

A testnet app still needs users to submit transactions, and those transactions can require fees denominated in the network's test token. A faucet sends a small amount to an address so a developer can deploy a contract or try a wallet flow. The tokens arrive on the test network and appear when the wallet is connected to that network.

## What a faucet request requires

A faucet can ask for an address and apply rate limits or eligibility checks to preserve a shared supply. The destination address is enough information to receive funds. When testing, record the network name and transaction hash so you can verify the funding on the corresponding explorer and distinguish a pending transfer from a balance on another chain.

## Giving a test account enough to pay gas

A developer requests a small amount of test ETH from a faucet and uses it to submit a testnet transaction. The faucet can limit requests to manage supply. The test balance belongs to that test network and does not fund transactions on mainnet.

## Sizing a test grant

A faucet sends 0.01 test ETH. At an assumed 10 gwei per gas, a test using 100,000 gas costs 0.001 test ETH. The grant covers ten such executions if fees stay fixed and no value is transferred. Reserve some balance for setup and failed transactions when planning a test suite.

## Further reading

- [Ethereum networks and testnets](https://ethereum.org/developers/docs/networks/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
