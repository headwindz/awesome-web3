---
term: "Liquidity Pool"
topic: "defi"
definition: "A liquidity pool holds assets in a smart contract so traders can swap against its reserves at prices set by the pool’s rules."
---

A pool holds 40 A and 80 B. After a trader puts in 10 A and takes out 16 B, it holds 50 A and 64 B. Both inventories change in a single swap.

A pool with ETH and a stablecoin lets a trader deposit one asset and withdraw the other through a swap. The [AMM](../amm-automated-market-maker/en.md) changes the quote as the pool's reserves change, and a fee usually goes to parties specified by the protocol.

<PoolDepth />

## Who owns the assets in a pool

A contract holds contributed assets under rules for trading or lending. Providers receive a position representing a claim on some of those assets. The format can be a fungible share or a position with parameters such as a price range.

## What changes after people use it

A swap changes the composition of the pool and can earn fees for active liquidity. A lending pool can have outstanding loans that affect the amount currently withdrawable. Read the pool's rules and balance data when evaluating what a position can redeem.

## Why a provider's percentage can change

Suppose a full-range pool issues shares to each depositor. If another provider deposits additional assets on the same terms, the original provider can own a smaller percentage of a larger pool. Their underlying claim need not drop by the same percentage because the reserves also increased.

## Where the other side of a swap comes from

If a pool holds ETH and a stablecoin, someone can send stablecoins into its contract and receive ETH from its reserves. After the trade, the reserve balances have changed, so the next quote can change too. Liquidity providers share exposure to that changing inventory under the pool's rules.

## Redeeming a share after trading

A provider owns 5% of a simple full-range pool with 200 units of A and 800 of B. Withdrawing returns 10 A and 40 B. If trading first changes reserves to 160 and 1,000, the same share returns 8 A and 50 B. The ownership fraction stayed fixed throughout.

## Further reading

- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
