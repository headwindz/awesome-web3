---
term: "AMM (Automated Market Maker)"
topic: "defi"
definition: "A type of decentralized exchange protocol that uses liquidity pools and algorithms to price assets. AMMs like Uniswap and PancakeSwap allow users to trade without traditional order books, using smart contracts to facilitate trades."
---

In a constant-product pool, a swap changes the reserve ratio and therefore the price offered to the next trade. Other AMMs use different curves or concentrate liquidity in selected price ranges.

In a simple constant-product AMM, buying one asset removes it from a [liquidity pool](../liquidity-pool/en.md) and adds the other asset. The price moves along the curve as reserves change, so a larger trade generally gets a worse average price in the same pool.

## How the pool quotes a trade

In a constant-product pool, depositing one asset and withdrawing the other moves the reserve ratio. A trade large relative to the reserves crosses a wider range of prices. The fee and the pool's curve determine the actual amount received, and other AMM designs use different curves or concentrate liquidity.

## How the price follows other markets

If an AMM quotes a different price from another venue, arbitrage trades can move the reserves until the difference narrows. Liquidity providers earn fees and end up holding a changing mix of assets. Their return therefore depends on trading activity and relative prices.

## Buying from a pool with two reserves

Imagine a pool with 100 A and 100 B that keeps their product at 10,000. Ignoring fees, putting in 25 A raises the A reserve to 125, so the B reserve falls to 80. The trader receives 20 B, an average of 0.8 B per A, although the initial reserve ratio was 1 to 1.

## How it works

1. **Read the reserves**: The pool has a balance of each asset.
2. **Quote the trade**: The pricing rule determines the output and accounts for fees.
3. **Update the reserves**: The pool receives the input asset and sends the output asset.

## Further reading

- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
