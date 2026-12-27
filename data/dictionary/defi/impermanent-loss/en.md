---
term: "Impermanent Loss"
topic: "defi"
definition: "Impermanent loss measures how much a liquidity position trails simply holding the original assets as their relative prices change, before fees."
---

How can a position double in value and still show a loss? Imagine starting with $200 and ending with $400. If the same tokens held separately would now fetch $500, the comparison leaves a $100 gap.

Suppose a pool holds two assets and one rises sharply against the other. Traders rebalance its reserves, leaving a [liquidity provider](../liquidity-provider-lp/en.md) with less of the asset that rose than they would have held outside the pool. Trading fees can offset the difference, and withdrawing can crystallize it.

<PoolReturns />

## Comparing against the original holdings

Suppose you deposit equal values of two assets into a constant-product pool. If one asset appreciates, arbitrage typically causes the pool to hold fewer units of the appreciating asset. Your share can gain in dollar terms and still be worth less than simply holding the original quantities.

## Including fees and incentives

Calculate the withdrawal value and compare it with the hold-only benchmark at the same prices. Trading fees and rewards can offset the difference. Concentrated positions add range dependence, so identify the pool design before applying a formula intended for full-range positions.

## Comparing a pool share with holding the tokens

Imagine a fee-free constant-product pool where one asset starts at $1 and later trades at $4 while the other stays at $1. An initial $100 of each asset would be worth $500 if held. After arbitrage rebalances the pool, that same pool share is worth $400. The $100 shortfall is 20% relative to holding, before any fees or incentives.

## How it works

1. **Start with equal values**: The position represents 100 units of each $1 asset.
2. **Rebalance at the new price**: At $4 for the first asset, the share represents 50 units of it and 200 units of the $1 asset.
3. **Compare at the same prices**: The pool share is worth $400. The original 100 units of each asset would be worth $500.

## What if the price comes back?

In the same fee-free pool, a return to the original price ratio restores the 100 and 100 mix if the position stays open and arbitrage completes. Withdrawing at 50 and 200 changes that path. Holding those quantities until both prices reach $1 leaves $250 versus $200 for the original basket.

## Further reading

- [Uniswap liquidity provision risks](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
- [Uniswap on liquidity provision](https://blog.uniswap.org/how-liquidity-provision-in-defi-works)
