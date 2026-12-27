---
term: "Cross-Chain"
topic: "networks-scaling"
definition: "A cross-chain operation coordinates activity on separate blockchains by passing messages or evidence between them."
---

A vote on one chain changes a setting on another. No coins have to move. The destination contract needs a reason to trust the message reporting the vote.

A [bridge](../bridge/en.md) can move a representation of an asset, while another cross-chain service may pass a message that triggers an action. Each destination contract has to decide what evidence it trusts about what happened on the source chain.

<Relay />

## Two ledgers have separate state

A transaction on one chain can emit an event that prompts an action elsewhere. The second chain needs a supported way to verify that message or trust whoever relays it. The two transactions can settle at different times, with separate fees and failure conditions.

## Tracing a cross-chain request

Find the source transaction and look for the message or deposit it created. Then examine the relay status and the destination transaction. A successful source receipt confirms only the first step of the route. The later record shows whether the intended destination state changed.

## Reading an action with two transaction histories

A user pays on chain A and receives a token on chain B through a messaging or liquidity service. The source payment and the destination delivery settle separately. When troubleshooting, look for the source transaction, the message or transfer status, and the destination transaction.

## When delivery succeeds but execution fails

A DAO sends an instruction to update a parameter on another network. The messenger authenticates the source, but the receiving contract rejects the value as out of range. Track the source transaction, message identifier and destination receipt separately. Retrying delivery alone cannot make the rejected value acceptable.

## Further reading

- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
- [Chainlink Cross-Chain Interoperability Protocol](https://docs.chain.link/ccip)
