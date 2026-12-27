---
term: "Collateral"
topic: "defi"
definition: "Collateral is an asset pledged to secure a debt. If its value falls too far, the lender or protocol may sell it to recover what’s owed."
---

Suppose a lender requires assets worth 150 to secure a loan of 100. If their value falls to 130, the loan still has backing, but the original safety margin has shrunk from 50 to 30.

If a lending protocol accepts 200 units of collateral value against a 100-unit debt, the starting [loan-to-value](../loan-to-value-ltv/en.md) is 50%. If the collateral price falls far enough, protocol rules may allow some of it to be sold or transferred to repay the debt.

<LiquidationThreshold />

## How pledged value supports debt

A lending protocol can lock deposited assets as collateral and let a borrower withdraw another asset. The collateral and debt are valued using the protocol's recognized prices. If the collateral falls or the borrowed asset rises, the same number of token units can support a smaller position.

## Following the liquidation condition

The protocol usually defines how much can be borrowed initially and when an existing loan becomes eligible for liquidation. These can be separate thresholds. Identify which deposits count as collateral and what price sources the protocol uses to evaluate them.

## Following a loan secured by ETH

Suppose you deposit $2,000 worth of ETH and borrow $800 of a dollar stablecoin. The ETH secures the debt and remains subject to the lending contract's rules until you repay or adjust the position. If ETH falls enough, the position can become eligible for liquidation even though you still hold the borrowed stablecoin.

## How much can be released?

A borrower owes 600 against collateral worth 1,000. At a uniform 75% liquidation threshold, 800 of collateral puts the loan exactly at the boundary. Removing 200 would consume the entire buffer. The protocol may impose a stricter withdrawal check, and interest can move the boundary while the request waits.

## Further reading

- [Aave borrowing](https://aave.com/help/borrowing/borrow-tokens)
- [Aave liquidation thresholds](https://aave.com/help/borrowing/liquidations)
