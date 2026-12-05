---
term: "Liquidity Provider (LP)"
topic: "defi"
definition: "A participant who adds assets to a pool or market so others can trade or borrow."
---

An LP commits assets to support trades. Protocol versions can represent the position differently, and a position restricted to a price range generally earns swap fees only while active.

An LP's position represents a claim on part of a [pool](../liquidity-pool/en.md), sometimes across a chosen price range. Its value depends on the assets the pool holds at withdrawal and the fees earned while the position was active.

## What the provider receives

An LP deposits assets under a pool's rules. In a full-range AMM, the provider can hold a share of the pool. In a concentrated design, the position can specify the prices where its assets participate and earn fees.

## Why returns vary by position

A pool can generate fees while a particular range earns little because trading takes place elsewhere. The provider's assets can also shift as the price crosses the range. Compare the actual position with the value of holding its original deposit.

## A simple range example

Imagine a position that supplies liquidity only while the price is between 90 and 110 in the pool's quoted units. Trades at 100 can use it and generate fees under the pool rules. Once the price moves outside the interval, the position can remain open without supplying liquidity to ordinary trades at the current price.

## What a pool share represents

Suppose you own 1% of a simple pool. When you remove your liquidity, you receive the assets that correspond to that share at withdrawal time. Trades may have changed the mix since your deposit, and fees can change the value of your position. Concentrated-liquidity positions account for ranges separately.

## Further reading

- [Uniswap on liquidity provision](https://blog.uniswap.org/how-liquidity-provision-in-defi-works)
- [Uniswap liquidity provision risks](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
