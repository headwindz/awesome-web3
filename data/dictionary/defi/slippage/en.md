---
term: "Slippage"
topic: "defi"
definition: "The difference between a trade's quoted outcome and its actual execution outcome."
---

A user can set a tolerance expressed as minimum output or maximum input. A trade can fail if execution would exceed that bound. Price impact from the trade itself is usually reflected in the initial quote.

If a swap quote promises 100 units and a 1% tolerance is applied to that quote, the resulting minimum is 99 units. [Price impact](../price-impact/en.md) is already reflected in the quote, while the minimum protects against further unfavorable changes before execution.

## A quote is conditional on market state

Suppose an interface quotes 1,000 units of a token and sets a minimum output of 990. An intervening trade can change the amount available. Settlement at 995 clears the condition, while an output below 990 fails that minimum in a typical exact-input swap.

## Tolerance and fees

A tighter minimum controls the worst allowed output but can make a transaction more likely to revert as conditions change. Gas can still be paid when an included transaction reverts. Compare the minimum with the quote and distinguish the cost imposed by your own trade from subsequent price changes.

## Comparing the quote with what actually arrives

Suppose a swap quotes 100 tokens and you set a minimum receive amount of 99. An intervening trade changes the output to 99.4, so the swap can still execute. At 98.8, a contract enforcing that limit reverts. A quote can already include your own price impact before any later changes.

## Further reading

- [Uniswap swaps and user protection](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
