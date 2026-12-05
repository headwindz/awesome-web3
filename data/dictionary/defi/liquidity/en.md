---
term: "Liquidity"
topic: "defi"
definition: "The ease with which an asset can be bought or sold without causing significant price changes. High liquidity means assets can be traded quickly with minimal slippage, while low liquidity leads to larger price impacts."
---

Liquidity is specific to trade size and venue. A token can trade actively overall while a particular pool or trading pair has shallow depth.

A token can have a visible price but little depth at that price. If a large order moves the price significantly, the market has limited [liquidity pool](../liquidity-pool/en.md) reserves or few nearby orders to absorb it.

## Measuring the capacity to trade

A market can quote a price for a tiny purchase while offering much less favorable terms for a larger one. In an order book, inspect the quantities at nearby prices. In an automated pool, inspect the reserves or active liquidity around the current price.

## Why turnover is a different measure

Reported volume summarizes trades that already happened. Depth describes how much could be traded near a price at a particular time. A busy market can lose depth when market makers withdraw, so evaluate the size you need to trade against the current quotes.

## A simple depth example

Suppose the first seller offers two units at 10 and the next offers eight units at 11. Buying one costs 10. Buying ten clears both offers and costs 108 before fees. The best visible quote remains a useful starting price, while available quantities determine the average execution price.

## Why the same order can get a different price

Imagine a market where many sellers offer a token around $1. A buyer can fill a larger order near that price than in a market with only a few sellers. In an AMM, the reserves and curve determine a similar measure of depth. A displayed price alone tells you little about the price for your full order.

## Further reading

- [Uniswap swaps and price impact](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps#price-impact)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
