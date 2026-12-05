---
term: "Collateral"
topic: "defi"
definition: "Assets pledged as security for a loan or to back a stablecoin's value. In DeFi lending, users deposit collateral to borrow other assets. If the collateral value drops below a threshold, liquidation may occur."
---

Protocols typically specify how much value can be borrowed against collateral and a separate threshold for liquidation. A position can become riskier if collateral falls, debt rises, or both occur.

If a lending protocol accepts 200 units of collateral value against a 100-unit debt, the starting [loan-to-value](../loan-to-value-ltv/en.md) is 50%. If the collateral price falls far enough, protocol rules may allow some of it to be sold or transferred to repay the debt.

## How pledged value supports debt

A lending protocol can lock deposited assets as collateral and let a borrower withdraw another asset. The collateral and debt are valued using the protocol's recognized prices. If the collateral falls or the borrowed asset rises, the same number of token units can support a smaller position.

## Following the liquidation condition

The protocol usually defines how much can be borrowed initially and when an existing loan becomes eligible for liquidation. These can be separate thresholds. Identify which deposits count as collateral and what price sources the protocol uses to evaluate them.

## Following a loan secured by ETH

Suppose you deposit $2,000 worth of ETH and borrow $800 of a dollar stablecoin. The ETH secures the debt and remains subject to the lending contract's rules until you repay or adjust the position. If ETH falls enough, the position can become eligible for liquidation even though you still hold the borrowed stablecoin.

## Further reading

- [Aave borrowing](https://aave.com/help/borrowing/borrow-tokens)
- [Aave liquidation thresholds](https://aave.com/help/borrowing/liquidations)
