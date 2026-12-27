---
term: "TVL (Total Value Locked)"
topic: "defi"
definition: "Total value locked (TVL) adds up the market value of assets a service counts as deposited in a protocol. Price changes alone can move the total."
---

A vault holds 20 coins at $5 each. Ten coins leave while the price doubles to $10. TVL still reads $100 even though depositors withdrew half the coins.

If the price of deposited assets doubles while their quantities stay constant, dollar-denominated TVL can double without a new deposit. Reporting methods also vary in how they count shared [liquidity pools](../liquidity-pool/en.md) and assets reused by several protocols.

<VaultValue />

## From token balances to a dollar value

An analytics service identifies contracts it counts for a protocol and values their balances using chosen prices. If token prices move, TVL can change without any deposits or withdrawals. Some services treat borrowed assets, staking positions, or bridge deposits differently.

## Using TVL in comparisons

Compare the methodology as well as the figure. A receipt token redeposited elsewhere can represent an existing claim that another measure already counts. TVL also says little by itself about liquidity at a given price or the security of the contracts holding the assets.

## Holding prices fixed

Value both days at the original $5 price. The first balance is worth $100 and the second just $50. This comparison isolates the change in coin quantity. Deposit and withdrawal records can then help explain why the quantity changed.

## Counting the same deposit twice

A vault deposits $100 into a lending protocol and receives a receipt worth $100. Summing the vault’s receipt and the lending protocol’s underlying assets produces $200 from a single outside deposit. An ecosystem report should explain whether it removes claims on assets already counted elsewhere.

## Further reading

- [DefiLlama TVL inclusion rules](https://docs.llama.fi/list-your-project/what-to-include-as-tvl)
- [DefiLlama data definitions](https://docs.llama.fi/analysts/data-definitions)
