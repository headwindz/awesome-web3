---
term: "Health Factor"
topic: "defi"
definition: "A health factor measures a loan’s buffer against liquidation. On Aave, a value below 1 makes the position eligible for liquidation."
---

At an 80% liquidation threshold, collateral worth 150 counts for 120 in the calculation. Divide by debt of 100 to get 1.2. If the debt grows to 120, the ratio reaches 1 even with unchanged prices.

A lending app may combine collateral values and liquidation thresholds into one health score. Posting more collateral or repaying debt can raise it, while a fall in collateral value can bring the position closer to [liquidation](../liquidation/en.md).

<LiquidationThreshold />

## What if only the collateral price changes?

Keep the debt at 100 and lower the collateral value from 150 to 125. At the same 80% threshold, 125 times 0.8 gives 100. The health factor reaches 1 through a different route. At a collateral value of 120 it falls to 0.96, below the liquidation threshold in this example.

## Reading the measure on a live position

If the protocol uses one as its threshold, a reading below one indicates eligibility under that protocol's rules. A price displayed elsewhere can differ from the input used by its oracle. Check collateral eligibility and debt across the whole account when interpreting the number.

## Combining two types of collateral

Suppose an account has $100 of collateral with an 80% liquidation threshold and $50 with a 60% threshold. Each contributes separately. The adjusted values are $80 and $30, so $100 of debt gives a health factor of 1.10. Applying the higher threshold to everything would give 1.20 and overstate the buffer.

## Comparing repayment with a top-up

With 120 of threshold-adjusted collateral and debt of 100, the factor is 1.2. Repaying 20 raises it to 1.5. Adding 20 of collateral at an 80% threshold raises it to 1.36 instead. Repayment reduces the denominator, while only the eligible fraction of a deposit increases the numerator.

## Further reading

- [Aave health factor formula](https://aave.com/docs/aave-v3/markets/health-factor)
- [Aave liquidation guide](https://aave.com/help/borrowing/liquidations)
