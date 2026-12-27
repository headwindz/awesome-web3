---
term: "Loan-to-Value (LTV)"
topic: "defi"
definition: "Loan-to-value (LTV) divides outstanding debt by the value of its collateral. A lender’s maximum LTV limits how much you can borrow."
aliases: ["LTV"]
---

Borrowing 60 against 100 gives a 60% LTV. When the backing falls to 80, the same loan reaches 75%. Only the denominator changed.

With 100 units of debt against 200 units of collateral value, the LTV is 50%. If the collateral value falls to 160 and debt stays constant, the ratio rises to 62.5%, bringing the position closer to possible [liquidation](../liquidation/en.md).

<LiquidationThreshold />

## What would restore the original ratio?

With collateral now worth 80, a debt of 48 would put the ratio back at 60%. The difference between 60 and 48 is 12. That calculation assumes the collateral value stays still and no interest accrues in the meantime.

## Borrowing limits and liquidation thresholds

The maximum LTV for adding debt can sit below the liquidation threshold. That gap gives a position some room after opening. Multiple collateral assets can have different parameters, so use the lending protocol's calculation when checking an actual account.

## Two limits on one loan

A market sets maximum LTV at 70% and the liquidation threshold at 80%. Against 1,000 of collateral, a debt of 700 exhausts the initial borrowing allowance. If the collateral falls to 875, the same debt reaches 80%. A 12.5% price decline consumed the ten percentage points between the ratios.

## Further reading

- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
