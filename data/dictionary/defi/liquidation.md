---
term: "Liquidation"
topic: "defi"
definition: "A lending protocol action that uses collateral to cover debt after a position breaches its risk threshold."
aliases: ["Lending Liquidation"]
---

A fall in collateral value, a rise in the value of borrowed assets, or growing debt can push a position into liquidation. On Aave, an eligible liquidator repays some or all of the debt allowed under the protocol rules and receives collateral, including the specified bonus. Other protocols may use different mechanics.

A [health factor](./health-factor.md) can fall when collateral declines or debt grows. When the position crosses the protocol's threshold, a liquidator may repay part of the debt and receive collateral according to the protocol's rules.

## How a position becomes eligible

An onchain lending position crosses a defined threshold when recognized collateral value no longer provides enough coverage for its debt. A liquidator can repay an allowed portion in exchange for collateral under the protocol's rules. The borrower can lose part of the collateral even when the debt is only partly repaid.

## What to look at before the threshold

Debt can rise as interest accrues, and prices of collateral or borrowed assets can move. A position's displayed safety figure depends on both sets of values. Check the protocol's recognized prices and thresholds because those inputs govern the liquidation decision.

## How it works

1. **Collateral value falls**: The loan has less backing while the debt stays the same.
2. **The threshold is crossed**: Protocol rules allow a liquidator to step in.
3. **Debt is repaid**: The liquidator receives collateral according to those rules.

## Further reading

- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
