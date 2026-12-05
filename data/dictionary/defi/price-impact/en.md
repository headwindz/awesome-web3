---
term: "Price Impact"
topic: "defi"
definition: "The effect of a trade’s own size on the price it receives from available liquidity."
---

With an automated market maker, a larger trade relative to pool depth changes the balance of assets more, usually worsening the average execution price. An app can estimate this impact before submission. Slippage can also arise after a quote, for example when other trades change the pool before execution.

Buying from a shallow [liquidity pool](../liquidity-pool/en.md) changes the reserve ratio more for each unit bought. A quote for a large trade therefore reflects a worse average rate than a tiny trade, even if no other transaction moves the market first.

## Why the last unit costs more

In many pools, buying an asset reduces its reserve and raises the price quoted to the next buyer. A large trade moves farther along that curve than a small one. The average execution price reflects all of those increments rather than the opening spot quote.

## Separating the trade from market movement

A route quote can already include that trade's expected impact. Another transaction arriving first can then change the executable quote further. Compare the current size-sensitive quote with a reference price to study impact, and compare the actual execution with your quote to study slippage.

## Measuring the effect of your order

Suppose the pool's current marginal price is $10 per token, but buying 20 tokens costs $220 before fees. Your average execution price is $11, or 10% above that reference. This difference comes from consuming liquidity along the pool's pricing curve. The same pool can quote a smaller price impact for a smaller trade.

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap v2 pricing mechanics](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
