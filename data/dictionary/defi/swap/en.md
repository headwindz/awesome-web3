---
term: "Swap"
topic: "defi"
definition: "An exchange of one asset for another, often executed through liquidity pools on a decentralized exchange."
---

A router may pick a single pool, trade through intermediate tokens, or split a trade across pools. Price impact depends on trade size and available liquidity along the route. Many exact-input swaps enforce a minimum output and revert if the transaction cannot deliver it.

A swap specifies what goes in and a minimum of what should come out, or sets a maximum input for a chosen output. The quote comes from the trading venue's current state, and [slippage](../slippage/en.md) settings control how much change the user accepts before execution.

## Exact input and exact output

With an exact-input swap, the sender fixes how much to spend and can set a minimum receipt. With exact output, the sender asks for a specific amount and can set a maximum input. Those bounds are settlement conditions that the router or pool checks when the transaction runs.

## Why the route affects the result

Trading through two pools can find deeper liquidity than a direct route, while introducing fees and execution at both steps. Read the amount delivered in the receipt or balances after the transaction. The quoted route describes the intended path at the time it was calculated.

## Reading a two-hop route

If a direct A-to-C pool has little liquidity, a router might trade A for B and then B for C. The wallet can show both steps as a single swap. The route matters because each pool contributes its own fees and price impact to the final output.

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap routing and quote API reference](https://developers.uniswap.org/docs/api-reference/aggregator_quote)
