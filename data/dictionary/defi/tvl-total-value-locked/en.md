---
term: "TVL (Total Value Locked)"
topic: "defi"
definition: "An estimate of the market value of assets deposited in a protocol or group of protocols."
---

TVL changes with deposits, withdrawals, and the market prices of the deposited assets. Methodologies differ on borrowed assets, staking, and double-counting, so comparisons need the measurement rules.

If the price of deposited assets doubles while their quantities stay constant, dollar-denominated TVL can double without a new deposit. Reporting methods also vary in how they count shared [liquidity pools](../liquidity-pool/en.md) and assets reused by several protocols.

## From token balances to a dollar value

An analytics service identifies contracts it counts for a protocol and values their balances using chosen prices. If token prices move, TVL can change without any deposits or withdrawals. Some services treat borrowed assets, staking positions, or bridge deposits differently.

## Using TVL in comparisons

Compare the methodology as well as the figure. A receipt token redeposited elsewhere can represent an existing claim that another measure already counts. TVL also says little by itself about liquidity at a given price or the security of the contracts holding the assets.

## A price change can dominate the headline

If a protocol holds 100 units of an asset and no users move funds, a valuation increase from 10 to 12 per unit raises its reported dollar TVL from 1,000 to 1,200. Comparing token balances alongside the dollar figure helps separate deposits and withdrawals from repricing.

## When TVL rises without new deposits

A protocol holds 100 ETH, each priced at $2,000, so that position contributes $200,000 to a dollar-based TVL figure. If ETH rises to $2,500 with no deposits or withdrawals, the contribution grows to $250,000. Compare measurement methods before treating two dashboards' totals as equivalent.

## Further reading

- [DefiLlama TVL inclusion rules](https://docs.llama.fi/list-your-project/what-to-include-as-tvl)
- [DefiLlama data definitions](https://docs.llama.fi/analysts/data-definitions)
