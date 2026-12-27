---
term: "RPC (Remote Procedure Call)"
topic: "smart-contracts"
definition: "A remote procedure call (RPC) lets an app ask a node to perform a task, such as reading a balance or broadcasting a signed transaction."
---

Two apps report different balances for the same address. Ask each node for its latest block number, then compare balances at the same block. This separates a timing difference from a data disagreement.

A wallet can ask an RPC endpoint for a balance, send a signed transaction, or look up a [receipt](../../wallets-transactions/transaction-receipt/en.md). The endpoint reports what its node sees. Independent verification can matter when an application depends on the answer.

<NodeLag />

## The interface between a wallet and a node

A wallet can use RPC calls to query a balance, simulate a call, or broadcast an already signed transaction. Nodes return structured responses that applications can decode. A remotely hosted endpoint can make setup easier while becoming a dependency for the application's view of the network.

## Reading the response in context

An endpoint can report a stale block or be connected to a different chain. A simulation reads a particular state and can produce a different outcome from an included transaction. Check the chain ID, block reference, and transaction receipt when a call result conflicts with the wallet's display.

## What a wallet asks a node

To show an account balance, a wallet sends a read request to an RPC endpoint and displays the result. To broadcast a payment, it usually signs locally and sends the signed transaction through RPC. A service that answers RPC requests can also enforce its own rate limits or lag behind the chain tip.

## Reading several balances consistently

A portfolio service queries ten token balances using latest. A new block arrives halfway through, so a swap can appear on only one side of the total. Fetch a block reference first and use it for every read. Retain the hash so the report can be checked against the same history later.

## Further reading

- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
