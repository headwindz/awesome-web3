---
term: "Slippage"
topic: "defi"
definition: "Slippage is the difference between the price you expect when submitting an order and the price you actually get."
---

A quote estimates 200 units. At execution you receive 198. The shortfall is 2 divided by 200, or 1%. A tolerance setting describes what you would accept, while this figure measures what happened.

If a swap quote promises 100 units and a 1% tolerance is applied to that quote, the resulting minimum is 99 units. [Price impact](../price-impact/en.md) is already reflected in the quote, while the minimum protects against further unfavorable changes before execution.

<SwapLimit />

## Where the minimum enters the trade

Suppose the order specifies a minimum of 199 units. A route that could deliver only 198 would fail that check. A minimum of 197 would let the same trade go through at 198. The limit sets a boundary without fixing the execution price.

## Tolerance and fees

A tighter minimum controls the worst allowed output but can make a transaction more likely to revert as conditions change. Gas can still be paid when an included transaction reverts. Compare the minimum with the quote and distinguish the cost imposed by your own trade from subsequent price changes.

## When the output is fixed

A buyer needs exactly 50 tokens and receives an estimate of 200 units of input. A 1% allowance gives a maximum cost of 202 under a simple percentage rule. At 201 the purchase can settle. At 203 the router must reject it if the limit is enforced. Network fees are separate.

## Further reading

- [Uniswap swaps and user protection](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
