---
term: "AMM (Automated Market Maker)"
topic: "defi"
definition: "An automated market maker (AMM) uses a formula to quote trades against a pool of assets. Each swap changes the pool and the next quote."
---

Start with 10 apples and 100 tokens in a toy pool. Keep their product at 1,000 and ignore fees. Taking two apples leaves eight, so the pool needs 125 tokens. Your two apples cost 25 tokens together.

In a simple constant-product AMM, buying one asset removes it from a [liquidity pool](../liquidity-pool/en.md) and adds the other asset. The price moves along the curve as reserves change, so a larger trade generally gets a worse average price in the same pool.

<PoolDepth />

## How the pool quotes a trade

Buy just one apple and the pool needs 1,000 divided by nine, or about 111.11 tokens. The first apple costs about 11.11 tokens. Subtract that from the two-apple price of 25 and you can see why the second apple costs about 13.89. Each purchase leaves fewer apples for the next buyer.

## How the price follows other markets

If an AMM quotes a different price from another venue, arbitrage trades can move the reserves until the difference narrows. Liquidity providers earn fees and end up holding a changing mix of assets. Their return therefore depends on trading activity and relative prices.

## How it works

1. **Read the reserves**: The pool has a balance of each asset.
2. **Quote the trade**: The pricing rule determines the output and accounts for fees.
3. **Update the reserves**: The pool receives the input asset and sends the output asset.

## Comparing pools at the same starting price

Scale the pool up to 100 apples and 1,000 tokens. Its initial ratio is still ten tokens per apple. Buying two now requires 100,000 divided by 98, less the existing 1,000, or about 20.41 tokens. A router comparing the two pools can save about 4.59 tokens before fees.

## Further reading

- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
