---
term: "Layer 1"
topic: "networks-scaling"
definition: "The base blockchain architecture that processes and records transactions. Examples include Bitcoin, Ethereum, Solana, and Cardano. L1s have their own native tokens and consensus mechanisms."
---

The layer label describes a system’s relationship to another system. Ethereum can be the Layer 1 settlement network for a rollup, while directly executing applications on the same base layer.

An L1 defines the rules that its nodes use to validate and settle transactions. An application that moves execution into a [layer 2](../layer-2/en.md) still needs a way to use the base chain for settlement or dispute resolution.

## The layer that settles its own state

Ethereum and Bitcoin are Layer 1 networks because their protocol and participants determine which base-chain transactions settle. A system built above a base chain can choose which functions to inherit from it. Some use the base chain to check proofs or resolve disputes over state updates.

## What belongs to the base layer

A token transfer on a rollup ordinarily executes on the rollup. Data or a settlement claim can reach the base chain later. The base-layer transaction and the user's rollup transaction therefore have different receipts, costs, and timing.

## Which fee buys which work

Paying a fee to a rollup can fund execution there and contribute to the costs it incurs to post data. A direct Layer 1 transaction pays for an operation on the underlying chain itself. Comparing the two requires identifying which execution, publication, and settlement services each fee covers.

## What it means to settle on a base chain

A user sends ETH on Ethereum mainnet and checks the transaction under Ethereum's own consensus rules. A rollup can process transactions separately and publish data or results for settlement on Ethereum. In that relationship, Ethereum is the layer 1.

## Further reading

- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
