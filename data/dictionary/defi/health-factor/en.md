---
term: "Health Factor"
topic: "defi"
definition: "A lending protocol's measure of how close a collateralized position is to liquidation."
---

In Aave, a position with $1,000 of collateral subject to an 80% liquidation threshold and $500 of debt has a health factor of 1.6. Aave can liquidate the position when that number falls below 1. Price changes and interest can move the ratio.

A lending app may combine collateral values and liquidation thresholds into one health score. Posting more collateral or repaying debt can raise it, while a fall in collateral value can bring the position closer to [liquidation](../liquidation/en.md).

## How the position responds to prices

A lending protocol can divide threshold-adjusted collateral by outstanding debt. With collateral worth 1,000 and an 80 percent liquidation threshold, debt worth 600 gives an illustrative health factor of about 1.33. A decline in collateral value or a rise in debt pushes the ratio lower.

## Reading the measure on a live position

If the protocol uses one as its threshold, a reading below one indicates eligibility under that protocol's rules. A price displayed elsewhere can differ from the input used by its oracle. Check collateral eligibility and debt across the whole account when interpreting the number.

## Watching a borrowing cushion shrink

In an Aave-style calculation, $1,000 of collateral at an 80% liquidation threshold backs $600 of debt with a health factor of about 1.33. If the collateral falls to $700, liquidation-weighted collateral falls to $560 and the health factor drops to about 0.93. The position can then become eligible for liquidation.

## Further reading

- [Aave health factor formula](https://aave.com/docs/aave-v3/markets/health-factor)
- [Aave liquidation guide](https://aave.com/help/borrowing/liquidations)
