---
term: "Testnet"
topic: "networks-scaling"
definition: "A blockchain network operated for testing applications, infrastructure, or protocol changes."
---

A testnet lets teams practice deployment and integration with assets intended for testing. Its traffic, validator configuration, and contract addresses can differ from mainnet, so a successful rehearsal establishes only part of the evidence for a release.

A testnet lets developers try contract deployments and transactions with separate funds and state. It can reveal how an app interacts with a live network, while congestion and usage can look different from [mainnet](../mainnet/en.md).

## What a test network can prove

A developer can deploy a contract, call it with test funds, and inspect receipts using similar tooling to production. This checks integration details such as signing, chain configuration, and decoding. The application can experiment without using its production balances.

## Where the exercise stops

A passing testnet flow cannot reproduce every feature of production liquidity, traffic, or infrastructure. Network resources and activity can differ, and test chains can be retired. Record which environment produced the evidence and keep addresses and keys appropriate to that environment.

## A useful release rehearsal

A team can test contract deployment, wallet network selection, and receipt parsing in a rehearsal on a test chain. Record the test deployment address, chain identifier, and expected result for each interaction. When moving to production, repeat the checks against the production contracts and configuration.

## Testing the same button against a separate ledger

A developer deploys a contract to a testnet, funds their wallet with faucet tokens and checks a deposit and withdrawal. That test can reveal signing or interface mistakes. A production deployment still needs its own configuration and review because addresses, dependencies and network behavior can differ.

## Further reading

- [Ethereum networks](https://ethereum.org/developers/docs/networks/)
- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIPS/eip-155)
