---
term: "Cross-Chain"
topic: "networks-scaling"
definition: "Technology that enables communication and asset transfers between different blockchain networks. Cross-chain solutions allow developers to build applications that can interact with multiple blockchains simultaneously."
---

A cross-chain instruction passes from a source-chain transaction through a message verification system to execution on a destination chain. Source confirmation can coexist with pending or failed execution on the destination.

A [bridge](./bridge.md) can move a representation of an asset, while another cross-chain service may pass a message that triggers an action. Each destination contract has to decide what evidence it trusts about what happened on the source chain.

## Two ledgers have separate state

A transaction on one chain can emit an event that prompts an action elsewhere. The second chain needs a supported way to verify that message or trust whoever relays it. The two transactions can settle at different times, with separate fees and failure conditions.

## Tracing a cross-chain request

Find the source transaction and look for the message or deposit it created. Then examine the relay status and the destination transaction. A successful source receipt confirms only the first step of the route. The later record shows whether the intended destination state changed.

## Further reading

- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
- [Chainlink Cross-Chain Interoperability Protocol](https://docs.chain.link/ccip)
