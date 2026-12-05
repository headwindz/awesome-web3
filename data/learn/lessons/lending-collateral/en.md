---
title: Lending and collateral
objectives:
  - Calculate a simplified health factor
  - Separate borrow limits from liquidation thresholds
  - 'Trace price, oracle, liquidity, and liquidation dependencies'
---

A loan can become liquidatable even when the borrower never misses a scheduled payment.

## Collateral enables rules without ordinary credit assessment

A lending protocol can let a user supply collateral and borrow another asset under predefined constraints. The lender depends on collateral value and enforcement rather than only a borrower’s promise. Supplied assets may earn interest funded by borrowers, subject to the pool’s rules. The supplied balance is a claim on a lending mechanism with contract, asset, and liquidity risks.

## A buffer protects the position

Our example starts with collateral worth 1,000 dollars, debt of 500, and a fictional liquidation threshold of 80%. A simplified health factor is collateral value × threshold ÷ debt: 1,000 × 0.8 ÷ 500 = 1.6. Below 1, the position is eligible for liquidation in this model. The initial borrowing limit can be more conservative than that threshold; the two parameters serve different jobs.

## Both sides of the ratio can move

A collateral price drop reduces the numerator. Interest or a rise in the debt asset’s value can increase the denominator. Correlations can change during stress. A borrower who remembers only the original dollar figures may miss a growing risk. The protocol usually relies on oracle values and its own accounting, not whatever price a user happens to see on another website.

## Liquidators enforce the rule through markets

A liquidator can repay permitted debt and receive collateral under the protocol’s incentive rules. Actual close factors, bonuses, caps, and available liquidity vary by system and market. Liquidation is not a free reset for the borrower: it can remove collateral on unfavorable terms. Severe market moves or unavailable liquidity can also create bad debt and losses for others.

## Withdrawal depends on remaining constraints

Supplying an asset does not always mean it can be withdrawn instantly in every condition. Outstanding debt can constrain collateral removal, and pool utilization can constrain available liquidity. Read the position as a coupled system: collateral, debt, interest, oracle, threshold, and liquidation markets. A high quoted supply yield does not cancel those dependencies.

```learn-demo
### Move collateral value toward the liquidation boundary

Fictional single-asset model at an 80% threshold and fixed $500 debt. Actual protocol rules vary.

- Collateral value
- Debt
- Threshold
- Health factor

### Supply | Begin with a collateral buffer

At $1,000 collateral, the simplified ratio is 1.6.

Above threshold

- $1,000
- $500
- 80%
- 1.60

### Borrow | Track the debt separately

Debt is a liability. It does not disappear when the collateral’s market price falls.

Debt outstanding

- $1,000
- $500
- 80%
- 1.60

### Reprice | Apply a changed collateral price

Move the control to test the ratio. Crossing below 1 makes liquidation possible under this model.

Check eligibility

- $600
- $500
- 80%
- 0.96

### Interpret | Eligibility is not the exact liquidation outcome

A protocol’s detailed rules and market conditions determine what can be repaid and seized. The lab shows eligibility only.

Eligible, not executed

- $600
- $500
- 80%
- 0.96
```

```learn-quiz
### What is 1,000 × 0.8 ÷ 500?

- 0.4.
- 2.8.
- 1.6.

The liquidation-weighted collateral is $800 against $500 of debt.

### Can liquidation risk rise without a missed scheduled payment?

- No. Only a late bank payment matters.
- Only after disconnecting a wallet.
- Yes. Collateral, debt prices, and accrued interest can change.

The position is monitored through value and protocol rules.

### Does eligibility tell you the exact collateral seized?

- No. Detailed liquidation rules and execution matter.
- Yes, every protocol always seizes everything.
- Yes, every protocol seizes exactly half.

Threshold crossing and actual liquidation are distinct stages.
```

## Takeaway

A loan is a changing ratio connected to oracles and markets, not a static pair of deposit and borrow numbers.

## Apply it

A borrower says “I still own the same number of ETH, so my risk is unchanged.” Explain the missing variables.
