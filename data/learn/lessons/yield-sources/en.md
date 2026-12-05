---
title: Where do returns come from?
objectives:
  - 'Distinguish fees, interest, issuance, and subsidies'
  - Separate nominal units from economic value
  - Identify layered risk in a yield strategy
---

Trace who pays a return before comparing percentages.

## Start with the payer

Borrowing interest is paid by borrowers. Swap fees come from traders. Staking rewards follow a network’s issuance and fee rules. Incentive tokens may be distributed by a project treasury. These sources have different sustainability and risk characteristics. A percentage on an interface combines assumptions about time, prices, compounding, utilization, and future rewards. It is not a complete explanation of the economic activity.

## A subsidy can raise the number without creating outside revenue

Suppose a strategy earns 5 fictional dollars of borrower interest and distributes reward tokens currently valued at 15 dollars on a 1,000-dollar position. The headline return is 2% for that period before costs. Only one quarter came from the observed borrower payment. If reward-token prices halve, the same number of distributed tokens contributes half as much dollar value.

## APR and APY depend on assumptions

APR is commonly a simple annualized rate. APY includes an assumed compounding schedule. A variable rate observed over a short interval may not persist for a year. Reinvestment may incur gas, slippage, and transaction risk. The unit of account also matters: earning more tokens can coincide with a lower total dollar value if their price falls.

## Strategies stack dependencies

A vault can lend one asset, receive a receipt token, pledge it elsewhere, and add incentives. Every extra layer introduces contracts, administrators, oracle paths, collateral dynamics, and liquidity constraints. A receipt token is not identical to cash in hand. The unwind may fail or become expensive precisely when many participants want to leave at once.

## Compare after costs and stress

Read the source of gross revenue, distribution rules, fees, asset exposure, and withdrawal conditions. Consider what happens when borrowing demand falls, rewards stop, prices move, or a contract is paused. For educational analysis, compare mechanisms rather than recommending a product based on a headline rate. A plausible payer explains a return source; it does not guarantee preservation of principal.

```learn-demo
### Decompose a headline return

Invented one-period returns on $1,000. No annualization, compounding, fees, or investment recommendation.

- Borrower interest
- Reward subsidy
- Gross period return
- Risk still present

### Headline | Start from the advertised number

The interface shows $20 of gross return, but the source is not yet explained.

Headline only

- Unknown
- Unknown
- $20 · 2%
- Not assessed

### Trace | Identify who paid

Borrowers paid $5. The project distributed tokens marked at $15. These are different funding sources.

Sources separated

- $5
- $15 at current price
- $20 · 2%
- Multiple dependencies

### Reprice | Reward-token value falls

The token count is unchanged, but its dollar contribution falls to $7.50.

Units ≠ value

- $5
- $7.50 after repricing
- $12.50 · 1.25%
- Asset price exposure

### Stop rewards | The subsidy ends

If interest is otherwise unchanged, the remaining gross return is $5. Future rates still depend on demand.

Ask what persists

- $5
- $0
- $5 · 0.5%
- Principal not guaranteed
```

```learn-quiz
### Which source is directly paid by borrowers?

- Lending interest.
- Every reward-token distribution.
- Every increase in a token’s quoted price.

Identify the actual payer instead of inferring from a headline rate.

### Reward-token count stays fixed while its price halves. What happens?

- Its marked dollar contribution halves.
- The dollar return is unchanged by definition.
- Principal automatically doubles.

Token units and economic value differ.

### Does APY guarantee its compounding assumptions will hold?

- Yes, it is a contractual fixed payment in every app.
- Only if the app has a vault icon.
- No. Rates, costs, and reinvestment can change.

An annualized illustration is not a prediction or safety guarantee.
```

## Takeaway

Identify the payer, the unit, the duration, the costs, and the failure path behind every return.

## Apply it

Break a hypothetical 12% yield into fees, interest, and incentives. Which parts disappear if new token rewards stop?
