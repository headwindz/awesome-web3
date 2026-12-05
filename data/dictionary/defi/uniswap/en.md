---
term: "Uniswap"
topic: "defi"
definition: "The pioneering decentralized exchange protocol using an automated market maker (AMM) model. Launched in 2018, Uniswap revolutionized DeFi by enabling permissionless token trading through liquidity pools. Uniswap V3 introduced concentrated liquidity for improved capital efficiency."
---

Uniswap includes several protocol generations. Version 2 uses constant-product pools, version 3 lets liquidity providers select ranges, and version 4 adds hooks that can alter pool behavior.

In pooled versions of Uniswap, liquidity providers deposit assets and a swap changes the composition of the pool. Concentrated liquidity lets providers select price ranges, so a trader's [price impact](../price-impact/en.md) depends on the liquidity near the current price.

## Following the route

A Uniswap trade may go directly through a pool or pass through intermediate assets. A router chooses or executes a route subject to the transaction's limits. The protocol version and chain determine which pool and contract are involved.

## What liquidity providers choose

Concentrated liquidity designs let providers allocate capital to a price range. A position earns from trades that use its liquidity while active. Price movement can change its asset composition and move it outside the active range, so fees depend on where trading occurs.

## Looking at a particular swap

A wallet might show a route through two pools and a minimum quantity of the output token. Onchain execution can update several reserves and produce a transfer to the user's address. Review the applicable version and settlement limits before assigning the outcome to a single pool.

## What changes when you choose a different pool

Two Uniswap pools for the same token pair can have different fee tiers and available liquidity. A router may choose one or split the order among several. The resulting quote depends on the actual pools and route, and providing liquidity exposes you to the rules of the pool version you choose.

## Further reading

- [Uniswap protocol documentation](https://developers.uniswap.org/docs)
- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
