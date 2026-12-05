---
term: "Impermanent Loss"
topic: "defi"
definition: "The shortfall of an automated market maker position relative to keeping the original assets, measured before accounting for fees and rewards."
---

Compare a liquidity position to holding the assets separately. A changing relative price changes what the position contains. Fees can offset the resulting difference, and closing the position realizes its value at that time.

Suppose a pool holds two assets and one rises sharply against the other. Traders rebalance its reserves, leaving a [liquidity provider](./liquidity-provider-lp.md) with less of the asset that rose than they would have held outside the pool. Trading fees can offset the difference, and withdrawing can crystallize it.

## Comparing against the original holdings

Suppose you deposit equal values of two assets into a constant-product pool. If one asset appreciates, arbitrage typically causes the pool to hold fewer units of the appreciating asset. Your share can gain in dollar terms and still be worth less than simply holding the original quantities.

## Including fees and incentives

Calculate the withdrawal value and compare it with the hold-only benchmark at the same prices. Trading fees and rewards can offset the difference. Concentrated positions add range dependence, so identify the pool design before applying a formula intended for full-range positions.

## Further reading

- [Uniswap liquidity provision risks](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
- [Uniswap on liquidity provision](https://blog.uniswap.org/how-liquidity-provision-in-defi-works)
