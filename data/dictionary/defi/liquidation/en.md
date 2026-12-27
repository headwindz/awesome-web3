---
term: "Liquidation"
topic: "defi"
definition: "Liquidation lets a lending protocol use collateral to cover debt once a position crosses its risk threshold."
aliases: ["Lending Liquidation"]
---

Suppose a position owes 90. A liquidator repays 30 and receives collateral worth 31.50 under a 5% bonus rule. The borrower now owes 60 and has less collateral securing it.

A [health factor](../health-factor/en.md) can fall when collateral declines or debt grows. When the position crosses the protocol's threshold, a liquidator may repay part of the debt and receive collateral according to the protocol's rules.

<LiquidationThreshold />

## How a position becomes eligible

An onchain lending position crosses a defined threshold when recognized collateral value no longer provides enough coverage for its debt. A liquidator can repay an allowed portion in exchange for collateral under the protocol's rules. The borrower can lose part of the collateral even when the debt is only partly repaid.

## What to look at before the threshold

Debt can rise as interest accrues, and prices of collateral or borrowed assets can move. A position's displayed safety figure depends on both sets of values. Check the protocol's recognized prices and thresholds because those inputs govern the liquidation decision.

## What changes after a position crosses its threshold

Suppose a lending contract marks a loan eligible for liquidation after the collateral falls in value. Depending on the protocol, a liquidator can repay part of the debt and receive collateral in return, often with a bonus. The borrower's remaining debt and collateral both change, and the exact outcome depends on the protocol's limits.

## How it works

1. **Collateral value falls**: The loan has less backing while the debt stays the same.
2. **The threshold is crossed**: Protocol rules allow a liquidator to step in.
3. **Debt is repaid**: The liquidator receives collateral according to those rules.

## Accounting for the liquidation bonus

Suppose a liquidator repays 100 of debt for collateral worth 105. Ignoring protocol fees, the borrower loses 105 of assets and sheds 100 of debt, reducing equity by five. The liquidator still bears execution costs and any change in value before selling the collateral.

## Further reading

- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
