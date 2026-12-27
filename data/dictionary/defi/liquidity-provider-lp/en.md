---
term: "Liquidity Provider (LP)"
topic: "defi"
definition: "A liquidity provider (LP) deposits assets into a trading pool to earn a share of fees. Swaps change the mix of assets the LP can withdraw."
---

Suppose you own a tenth of a simple pool holding 50 A and 64 B. A proportional withdrawal returns 5 A and 6.4 B, even if you originally supplied a different mix.

An LP's position represents a claim on part of a [pool](../liquidity-pool/en.md), sometimes across a chosen price range. Its value depends on the assets the pool holds at withdrawal and the fees earned while the position was active.

<PoolReturns />

## What the provider receives

An LP deposits assets under a pool's rules. In a full-range AMM, the provider can hold a share of the pool. In a concentrated design, the position can specify the prices where its assets participate and earn fees.

## Why returns vary by position

A pool can generate fees while a particular range earns little because trading takes place elsewhere. The provider's assets can also shift as the price crosses the range. Compare the actual position with the value of holding its original deposit.

## A simple range example

Imagine a position that supplies liquidity only while the price is between 90 and 110 in the pool's quoted units. Trades at 100 can use it and generate fees under the pool rules. Once the price moves outside the interval, the position can remain open without supplying liquidity to ordinary trades at the current price.

## What a pool share represents

Suppose you own 1% of a simple pool. When you remove your liquidity, you receive the assets that correspond to that share at withdrawal time. Trades may have changed the mix since your deposit, and fees can change the value of your position. Concentrated-liquidity positions account for ranges separately.

## Estimating fees across a range boundary

Suppose a position supplies 10% of active liquidity while a swap generates $30 in distributable fees. It then leaves range before another $70 accrues. Its share is $3, even though the pool collected $100. A fee estimate needs the liquidity active during each part of the trade.

## Further reading

- [Uniswap on liquidity provision](https://blog.uniswap.org/how-liquidity-provision-in-defi-works)
- [Uniswap liquidity provision risks](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
