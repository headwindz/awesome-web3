---
term: "Loan-to-Value (LTV)"
topic: "defi"
definition: "The value of a debt divided by the value of the collateral securing it."
aliases: ["LTV"]
---

A position with $500 of debt and $1,000 of collateral has a 50% LTV. Protocols can set a maximum borrowing LTV and a separate liquidation threshold. Market prices and interest change a position’s ratio over time, and protocols may apply different risk parameters to different forms of collateral.

With 100 units of debt against 200 units of collateral value, the LTV is 50%. If the collateral value falls to 160 and debt stays constant, the ratio rises to 62.5%, bringing the position closer to possible [liquidation](../liquidation/en.md).

## Calculating the ratio

If a position owes assets worth 600 units and pledges collateral worth 1,000, its current LTV is 60 percent. If the collateral's value falls to 800 with the same debt, LTV rises to 75 percent without any new borrowing.

## Borrowing limits and liquidation thresholds

The maximum LTV for adding debt can sit below the liquidation threshold. That gap gives a position some room after opening. Multiple collateral assets can have different parameters, so use the lending protocol's calculation when checking an actual account.

## Reading the ratio as prices move

If a borrower owes $500 against collateral worth $1,000, the position's current LTV is 50%. If collateral value falls to $800 and debt stays the same, the current LTV rises to 62.5%. Lending apps may also show a maximum LTV for opening or increasing debt, with a separate liquidation threshold.

## Further reading

- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
