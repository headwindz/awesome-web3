---
term: "Polygon"
topic: "networks-scaling"
definition: "A blockchain ecosystem that includes Polygon PoS, an Ethereum-connected chain with its own validators."
---

Polygon is an ecosystem name. Polygon PoS runs with its own proof-of-stake validator system and checkpoints to Ethereum. Identify the specific Polygon network before comparing its settlement or bridging assumptions.

Polygon PoS and other Polygon-associated networks can have separate transaction histories and security models. A wallet user should check which network is selected and which [bridge](../bridge/en.md) route a transfer uses.

## One brand can refer to several networks

Polygon PoS and Polygon-based rollup deployments have different protocols and settlement arrangements. Similar wallet tooling or branding does not merge their account histories. Use the chain name and identifier when checking a token balance or deployment.

## Reading bridge and settlement claims

Two systems can both offer a bridge to Ethereum while relying on different mechanisms for deciding withdrawals. Examine the specific network's contracts and verification process. Treat a locally included transaction and an Ethereum-settled withdrawal as separate observations.

## An example from wallet setup

Imagine a wallet already holds a token on Ethereum and then adds Polygon PoS as a network. Switching the view shows Polygon PoS state, which can show no balance for that asset. A bridge or exchange withdrawal can create a destination balance, using the precise destination network selected for that operation.

## Which Polygon network does the app mean?

A wallet or bridge may say “Polygon” while an application names Polygon PoS specifically. The network name matters because addresses, balances and withdrawal paths are interpreted on a particular chain. When comparing architecture, look up that chain's own consensus and settlement model.

## Further reading

- [Polygon PoS overview](https://docs.polygon.technology/pos/overview/)
- [Polygon PoS architecture](https://docs.polygon.technology/pos/architecture/overview/)
