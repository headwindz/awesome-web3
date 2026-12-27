---
term: "Testnet"
topic: "networks-scaling"
definition: "A testnet is a separate blockchain for rehearsing transactions and testing applications without spending mainnet assets."
---

A developer gives a hundred testers practice coins and resets the game. A test network lets the team observe real transaction failures without spending mainnet coins on every rehearsal.

A testnet lets developers try contract deployments and transactions with separate funds and state. It can reveal how an app interacts with a live network, while congestion and usage can look different from [mainnet](../mainnet/en.md).

<Network />

## What a test network can prove

A developer can deploy a contract, call it with test funds, and inspect receipts using similar tooling to production. This checks integration details such as signing, chain configuration, and decoding. The application can experiment without using its production balances.

## Where the exercise stops

A passing testnet flow cannot reproduce every feature of production liquidity, traffic, or infrastructure. Network resources and activity can differ, and test chains can be retired. Record which environment produced the evidence and keep addresses and keys appropriate to that environment.

## A useful release rehearsal

A team can test contract deployment, wallet network selection, and receipt parsing in a rehearsal on a test chain. Record the test deployment address, chain identifier, and expected result for each interaction. When moving to production, repeat the checks against the production contracts and configuration.

## Testing the same button against a separate ledger

A developer deploys a contract to a testnet, funds their wallet with faucet tokens and checks a deposit and withdrawal. That test can reveal signing or interface mistakes. A production deployment still needs its own configuration and review because addresses, dependencies and network behavior can differ.

## Testing failure as well as success

A team tests a token checkout with a funded wallet, then repeats it with insufficient allowance and with the wrong network selected. The first failure should leave the invoice unpaid. The second should stop before signing. Record the test deployment addresses so another tester can reproduce each result.

## Further reading

- [Ethereum networks](https://ethereum.org/developers/docs/networks/)
- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIPS/eip-155)
