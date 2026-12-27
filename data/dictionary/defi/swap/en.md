---
term: "Swap"
topic: "defi"
definition: "A swap exchanges one asset for another. A trading app quotes a route and the settlement contract checks the trade against your limits."
---

“Spend exactly 10 A” and “receive exactly 10 B” describe different orders. In the first, the output can vary. In the second, the amount you pay can vary within your limit.

A swap specifies what goes in and a minimum of what should come out, or sets a maximum input for a chosen output. The quote comes from the trading venue's current state, and [slippage](../slippage/en.md) settings control how much change the user accepts before execution.

<SwapLimit />

## Exact input and exact output

With an exact-input swap, the sender fixes how much to spend and can set a minimum receipt. With exact output, the sender asks for a specific amount and can set a maximum input. Those bounds are settlement conditions that the router or pool checks when the transaction runs.

## Why the route affects the result

Trading through two pools can find deeper liquidity than a direct route, while introducing fees and execution at both steps. Read the amount delivered in the receipt or balances after the transaction. The quoted route describes the intended path at the time it was calculated.

## Reading a two-hop route

If a direct A-to-C pool has little liquidity, a router might trade A for B and then B for C. The wallet can show both steps as a single swap. The route matters because each pool contributes its own fees and price impact to the final output.

## Checking a quote with different decimals

A receipt shows 2500000 units leaving a six-decimal token account and 125000000 units arriving in an eight-decimal token. The trader exchanged 2.5 for 1.25, an effective rate of 0.5 output tokens per input token. Dividing the raw numbers directly would give 50.

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap routing and quote API reference](https://developers.uniswap.org/docs/api-reference/aggregator_quote)
