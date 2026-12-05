---
title: Swaps and liquidity pools
objectives:
  - Calculate a simple constant-product swap
  - 'Separate price impact, slippage, and fees'
  - Explain an LP’s changing asset mix
---

Trade against reserves and watch the price move. A larger order changes the pool more.

## The counterparty is a pool of assets

In a simple automated market maker, a contract holds two assets supplied by liquidity providers. A trader deposits one and receives the other according to a pricing rule. Our fictional pool starts with 100 X and 1,000 Y. The ratio gives an initial marginal price of 10 Y per X. This is a model of a basic constant-product pool, not every exchange design.

## Follow the invariant

Ignoring fees, x × y remains 100,000. If a trader adds 10 X, the new X reserve is 110 and the new Y reserve is 100,000 ÷ 110, about 909.09. The trader receives about 90.91 Y, less than the 100 Y suggested by multiplying the initial marginal price by ten. The trade itself changes the reserves and therefore the execution price.

## Price impact differs from slippage

Price impact is the change caused by the order relative to available liquidity. Slippage commonly describes the difference between a quoted and actual execution result, including changes before execution. A minimum-output condition can cause the operation to revert if the result is worse than the user permits. It does not make the pool deep enough to fulfill an unrealistic price.

## LPs hold an evolving inventory

A liquidity provider owns a claim on a changing mix of reserves and earns applicable fees. As external prices change, arbitrage trades alter the pool’s composition. The resulting value can differ from simply holding the original assets, often discussed as impermanent loss or divergence loss. Fees may compensate, but do not guarantee that supplying liquidity outperforms holding.

## Actual pools add more parameters

Concentrated liquidity restricts positions to chosen price ranges. Some pools use different invariants, dynamic fees, or hooks. Tokens can have transfer restrictions or unusual behavior. The displayed yield can exclude inventory changes, gas, and reward-token price changes. Understand the pool design, range, fee rules, and exit liquidity before treating its statistics as a simple savings return.

```learn-demo
### Change the order size; watch the reserves

Fictional constant-product pool. No trading fees, gas, taxes, or external price changes. Values are rounded.

- X reserve
- Y reserve
- Trader receives
- Average execution

### Before | Start from 100 X and 1,000 Y

The initial marginal price is 10 Y per X. The product is 100,000.

Initial reserves

- 100 X
- 1,000 Y
- Nothing yet
- 10 Y per X

### Quote | Choose how much X to sell

The control changes the input. A larger order consumes proportionally more Y liquidity.

Order selected

- 100 X
- 1,000 Y
- Quote pending
- Initial price 10

### Swap | Keep the product constant

X enters; Y leaves. Read the actual reserve change and output rather than multiplying by the old price.

Reserves updated

- 110 X
- 909.09 Y
- 90.91 Y
- 9.09 Y per X

### Compare | The next marginal price is different

The new reserve ratio is lower. Price impact follows the order size relative to pool depth.

Price moved

- 110 X
- 909.09 Y
- 90.91 Y
- Next price 8.26
```

```learn-quiz
### Ignoring fees, what Y remains after adding 10 X to 100 X / 1,000 Y?

- Exactly 900 Y.
- About 909.09 Y.
- Exactly 1,100 Y.

Keep x × y = 100,000, so y = 100,000 / 110.

### What does a minimum-output condition do?

- Creates extra pool reserves.
- Guarantees no gas cost on a revert.
- Rejects execution below the permitted output under the rule.

It constrains execution, not market liquidity or all costs.

### Does earning LP fees guarantee outperforming holding the assets?

- Yes, fees eliminate every loss.
- Only when there are two tokens.
- No. Inventory changes and other costs also matter.

Evaluate total position value, not fee income alone.
```

## Takeaway

A swap changes the market it uses. Quotes, execution conditions, liquidity depth, and inventory risk belong together.

## Apply it

Compare selling 1 X and 50 X into the same pool. Explain why the average price differs without blaming a random fee.
