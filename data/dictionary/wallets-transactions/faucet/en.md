---
term: "Faucet"
topic: "wallets-transactions"
definition: "A service that distributes small amounts of cryptocurrency for free, typically on testnets. Faucets help developers obtain test tokens for building and testing applications without spending real money."
---

A developer might request a small amount of Sepolia ETH to deploy a test contract and pay for its transactions. The balance exists on the test network and cannot pay fees on mainnet.

A developer can request test ETH from a faucet to try a deployment on a [testnet](../../networks-scaling/testnet/en.md). The funds pay fees in that test environment. A request limit helps prevent one person from draining the faucet.

## Why developers need test balances

A testnet app still needs users to submit transactions, and those transactions can require fees denominated in the network's test token. A faucet sends a small amount to an address so a developer can deploy a contract or try a wallet flow. The tokens arrive on the test network and appear when the wallet is connected to that network.

## What a faucet request requires

A faucet can ask for an address and apply rate limits or eligibility checks to preserve a shared supply. The destination address is enough information to receive funds. When testing, record the network name and transaction hash so you can verify the funding on the corresponding explorer and distinguish a pending transfer from a balance on another chain.

## Giving a test account enough to pay gas

A developer requests a small amount of test ETH from a faucet and uses it to submit a testnet transaction. The faucet can limit requests to manage supply. The test balance belongs to that test network and does not fund transactions on mainnet.

## Further reading

- [Ethereum networks and testnets](https://ethereum.org/developers/docs/networks/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
