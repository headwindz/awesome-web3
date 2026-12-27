---
term: "Price Impact"
topic: "defi"
definition: "Price impact is the change in price caused by your own trade as it consumes available liquidity."
---

A quote for one token is $10. A quote for ten averages $10.30 each at the same instant. With fees excluded, the larger order itself accounts for the 3% premium in this example.

Buying from a shallow [liquidity pool](../liquidity-pool/en.md) changes the reserve ratio more for each unit bought. A quote for a large trade therefore reflects a worse average rate than a tiny trade, even if no other transaction moves the market first.

<PoolDepth />

## Why the last unit costs more

In many pools, buying an asset reduces its reserve and raises the price quoted to the next buyer. A large trade moves farther along that curve than a small one. The average execution price reflects all of those increments rather than the opening spot quote.

## Separating the trade from market movement

A route quote can already include that trade's expected impact. Another transaction arriving first can then change the executable quote further. Compare the current size-sensitive quote with a reference price to study impact, and compare the actual execution with your quote to study slippage.

## Reading the total on the quote

At the initial price, ten tokens would cost $100. The larger quote asks for $103. That $3 difference is visible before anyone submits the order. If the price moves again while the order waits, compare the final execution with the $103 quote to measure that separate change.

## Does splitting a trade help?

In a fee-free constant-product pool, two consecutive buys that remove five tokens each leave the same final reserves as one purchase of ten, provided nobody else trades. The second order starts where the first ended. Splitting across independent pools can change the result because the second pool still has its original reserves.

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap v2 pricing mechanics](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
