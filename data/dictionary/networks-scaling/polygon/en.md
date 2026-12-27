---
term: "Polygon"
topic: "networks-scaling"
definition: "Polygon is a family of blockchain technologies. Polygon PoS uses its own validators and submits periodic checkpoints to Ethereum."
---

A guide says “deploy on Polygon.” Before looking up a contract, identify the network the guide means. Polygon PoS and Polygon zkEVM have separate histories and different ways of settling transactions.

Polygon PoS and other Polygon-associated networks can have separate transaction histories and security models. A wallet user should check which network is selected and which [bridge](../bridge/en.md) route a transfer uses.

<Network />

## One brand can refer to several networks

Polygon PoS and Polygon-based rollup deployments have different protocols and settlement arrangements. Similar wallet tooling or branding does not merge their account histories. Use the chain name and identifier when checking a token balance or deployment.

## Reading bridge and settlement claims

Two systems can both offer a bridge to Ethereum while relying on different mechanisms for deciding withdrawals. Examine the specific network's contracts and verification process. Treat a locally included transaction and an Ethereum-settled withdrawal as separate observations.

## An example from wallet setup

Imagine a wallet already holds a token on Ethereum and then adds Polygon PoS as a network. Switching the view shows Polygon PoS state, which can show no balance for that asset. A bridge or exchange withdrawal can create a destination balance, using the precise destination network selected for that operation.

## Which Polygon network does the app mean?

A wallet or bridge may say “Polygon” while an application names Polygon PoS specifically. The network name matters because addresses, balances and withdrawal paths are interpreted on a particular chain. When comparing architecture, look up that chain's own consensus and settlement model.

## Following a Polygon PoS checkpoint

Bor produces the blocks containing a payment. Heimdall validators coordinate checkpoints that summarize ranges of those blocks for Ethereum. To investigate an exit waiting for a checkpoint, compare the payment’s Bor block number with the latest checkpoint range. An Ethereum transaction for an earlier range cannot cover a later payment.

## Further reading

- [Polygon PoS overview](https://docs.polygon.technology/pos/overview/)
- [Polygon PoS architecture](https://docs.polygon.technology/pos/architecture/overview/)
