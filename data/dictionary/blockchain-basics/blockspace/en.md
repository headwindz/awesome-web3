---
term: "Blockspace"
topic: "blockchain-basics"
definition: "Blockspace is the limited capacity a network offers for transactions and data in each block. When demand exceeds capacity, users compete for inclusion through fees."
aliases: ["Block Space"]
---

Two people offer the same total fee. One transaction needs twice as much room. A Bitcoin miner comparing fees per unit of space earns twice the rate from the smaller one.

Many users may want inclusion when a popular launch opens. Since a block has limited capacity, [base fees](../../wallets-transactions/base-fee/en.md) and ordering incentives can rise as demand exceeds the space available.

<FeeDensity />

## How transactions compete for capacity

On Ethereum, execution gas measures work against a per-block limit. A call that updates several contract records can use more of the budget than a plain native-asset payment. During a burst of demand, some transactions wait for future blocks. Fees affect whether a transaction is eligible and how appealing it is to the producer, within the chain rules.

## Why a single capacity figure can mislead

A rollup may need base-layer data space even when most execution happens on its own chain. Ethereum blobs have a separate fee market from ordinary execution gas. When comparing congestion or cost, identify the constrained resource first. An increase in capacity for one type of data can leave fees driven by demand for a different resource.

## Why two transfers can cost different amounts

Imagine many people submitting transactions for the same NFT launch. Each block still has a limit on the work it can include. Some users offer higher fees to get included sooner, pushing up the cost of even a simple transfer. When demand falls, the same kind of transfer can become cheaper.

## When batching saves capacity

Suppose ten separate payouts each consume 50,000 gas. A contract that distributes all ten in 330,000 gas saves 170,000 units by sharing work. The batch still needs room for the whole call. If only 300,000 units remain in a block, individual payouts could fit where that batch cannot.

## Further reading

- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
