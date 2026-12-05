---
term: "RPC (Remote Procedure Call)"
topic: "smart-contracts"
definition: "A protocol that enables communication between a client application and a blockchain node. RPC nodes provide the infrastructure for applications to read blockchain data and submit transactions."
---

A wallet can read a balance with an RPC query and broadcast a separately signed transaction through the same endpoint. A slow or stale RPC provider can make the wallet’s view lag even while the chain continues operating.

A wallet can ask an RPC endpoint for a balance, send a signed transaction, or look up a [receipt](../../wallets-transactions/transaction-receipt/en.md). The endpoint reports what its node sees. Independent verification can matter when an application depends on the answer.

## The interface between a wallet and a node

A wallet can use RPC calls to query a balance, simulate a call, or broadcast an already signed transaction. Nodes return structured responses that applications can decode. A remotely hosted endpoint can make setup easier while becoming a dependency for the application's view of the network.

## Reading the response in context

An endpoint can report a stale block or be connected to a different chain. A simulation reads a particular state and can produce a different outcome from an included transaction. Check the chain ID, block reference, and transaction receipt when a call result conflicts with the wallet's display.

## What a wallet asks a node

To show an account balance, a wallet sends a read request to an RPC endpoint and displays the result. To broadcast a payment, it usually signs locally and sends the signed transaction through RPC. A service that answers RPC requests can also enforce its own rate limits or lag behind the chain tip.

## Further reading

- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
