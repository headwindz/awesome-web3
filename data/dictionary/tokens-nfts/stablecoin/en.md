---
term: "Stablecoin"
topic: "tokens-nfts"
definition: "A token designed to track a reference value, commonly one unit of a government-issued currency."
---

A stablecoin aims at a reference price. Reserve-backed, collateral-backed, and other models use different mechanisms. Market prices may diverge from the reference even when eligible holders can redeem with an issuer.

A stablecoin's price can leave its target when redemption becomes difficult or demand moves faster than supply. How it returns to its [peg](../peg-depeg/en.md) depends on its mechanisms, such as reserve-backed redemptions or protocol incentives.

## How different designs target stability

One stablecoin can depend on an issuer holding reserves and redeeming eligible tokens. Another can be minted against onchain collateral and use liquidation rules. Other designs use incentives with different assumptions. The market price reflects how traders value those mechanisms and their ability to use them.

## What a holder can actually redeem

Selling on an exchange, swapping through a pool, and redeeming with an issuer are different routes. The conditions can include identity checks, minimum amounts, or available liquidity. Trace which asset and issuer are involved before assuming a particular price or redemption path.

## A small example of two prices

A pool might quote 0.99 units of the reference currency for one token while an eligible customer can redeem for one unit before fees. The gap can persist when minimum sizes, timing, or costs make redemption unattractive. Inspect both routes to understand which price is available to a particular holder.

## Following a dollar target through a trade

A stablecoin can aim for $1 while trading at a slightly different price on a DEX. Depending on the design, authorized redemption, collateral management or another mechanism can encourage the market price to return toward the target. Those mechanisms have different requirements and risks.

## Further reading

- [Circle USDC terms](https://www.circle.com/legal/usdc-terms)
- [Ethereum stablecoin overview](https://ethereum.org/stablecoins/)
