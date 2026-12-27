---
term: "Liquidity"
topic: "defi"
definition: "Liquidity describes how much you can buy or sell near the current price. Larger orders tend to move prices more in thin markets."
---

A buyer offers $10 each for five tokens and another offers $8 each for fifty. Selling ten immediately earns $90. The best visible price covered only half the order.

A token can have a visible price but little depth at that price. If a large order moves the price significantly, the market has limited [liquidity pool](../liquidity-pool/en.md) reserves or few nearby orders to absorb it.

<PoolDepth />

## Measuring the capacity to trade

A market can quote a price for a tiny purchase while offering much less favorable terms for a larger one. In an order book, inspect the quantities at nearby prices. In an automated pool, inspect the reserves or active liquidity around the current price.

## Why turnover is a different measure

Reported volume summarizes trades that already happened. Depth describes how much could be traded near a price at a particular time. A busy market can lose depth when market makers withdraw, so evaluate the size you need to trade against the current quotes.

## Computing the average sale price

The first five tokens bring in $50 and the next five bring in $40. Divide the $90 proceeds by ten to get $9 per token before fees. An order small enough to fit the first bid would have received $10 per token.

## Comparing two bids for a large sale

Venue A bids $10 for one token and $8 for the next nine. Venue B bids $9 throughout. Selling ten yields $82 on A and $90 on B before fees. A merchant converting an entire payment can use the executable total to compare venues even when A shows the best headline bid.

## Further reading

- [Uniswap swaps and price impact](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps#price-impact)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
