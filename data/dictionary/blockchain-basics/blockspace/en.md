---
term: "Blockspace"
topic: "blockchain-basics"
definition: "The limited capacity for transactions or data in a block."
aliases: ["Block Space"]
---

Capacity varies by protocol. Ethereum budgets transaction execution through each block’s gas limit, so complex transactions consume more of this capacity than a simple transfer. Ethereum prices execution gas around a target below the block limit and prices blob data separately.

Many users may want inclusion when a popular launch opens. Since a block has limited capacity, [base fees](../../wallets-transactions/base-fee/en.md) and ordering incentives can rise as demand exceeds the space available.

## How transactions compete for capacity

On Ethereum, execution gas measures work against a per-block limit. A call that updates several contract records can use more of the budget than a plain native-asset payment. During a burst of demand, some transactions wait for future blocks. Fees affect whether a transaction is eligible and how appealing it is to the producer, within the chain rules.

## Why a single capacity figure can mislead

A rollup may need base-layer data space even when most execution happens on its own chain. Ethereum blobs have a separate fee market from ordinary execution gas. When comparing congestion or cost, identify the constrained resource first. An increase in capacity for one type of data can leave fees driven by demand for a different resource.

## Why two transfers can cost different amounts

Imagine many people submitting transactions for the same NFT launch. Each block still has a limit on the work it can include. Some users offer higher fees to get included sooner, pushing up the cost of even a simple transfer. When demand falls, the same kind of transfer can become cheaper.

## Further reading

- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
