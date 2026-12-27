---
term: "Layer 1"
topic: "networks-scaling"
definition: "A layer 1 is a base blockchain that uses its own consensus rules to settle transactions. Other systems can build on its settlement guarantees."
---

A payment app disappears. If the transfer settled directly on a base chain, another client can read that chain’s history and reconstruct the payment without the app’s database.

An L1 defines the rules that its nodes use to validate and settle transactions. An application that moves execution into a [layer 2](../layer-2/en.md) still needs a way to use the base chain for settlement or dispute resolution.

<WalletView />

## The layer that settles its own state

Ethereum and Bitcoin are Layer 1 networks because their protocol and participants determine which base-chain transactions settle. A system built above a base chain can choose which functions to inherit from it. Some use the base chain to check proofs or resolve disputes over state updates.

## What belongs to the base layer

A token transfer on a rollup ordinarily executes on the rollup. Data or a settlement claim can reach the base chain later. The base-layer transaction and the user's rollup transaction therefore have different receipts, costs, and timing.

## Which fee buys which work

Paying a fee to a rollup can fund execution there and contribute to the costs it incurs to post data. A direct Layer 1 transaction pays for an operation on the underlying chain itself. Comparing the two requires identifying which execution, publication, and settlement services each fee covers.

## What it means to settle on a base chain

A user sends ETH on Ethereum mainnet and checks the transaction under Ethereum's own consensus rules. A rollup can process transactions separately and publish data or results for settlement on Ethereum. In that relationship, Ethereum is the layer 1.

## Tracing the cost of shared settlement

A rollup pays the base network 0.03 ETH to publish data for 600 transfers. Equal allocation gives 0.00005 ETH per transfer for that component. Actual charges can vary with the data each transfer adds. The rollup also pays for execution infrastructure, so the base-layer payment explains only part of the invoice.

## Further reading

- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
