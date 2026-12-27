---
term: "Stablecoin"
topic: "tokens-nfts"
definition: "A stablecoin aims to track a reference value such as one US dollar. Its ability to stay close depends on its backing and stabilization mechanism."
---

A dollar stablecoin stays near $1 while the dollar moves against the euro. A euro-denominated wallet can still show a changing balance value. Stability always has a reference unit.

A stablecoin's price can leave its target when redemption becomes difficult or demand moves faster than supply. How it returns to its [peg](../peg-depeg/en.md) depends on its mechanisms, such as reserve-backed redemptions or protocol incentives.

<PegGap />

## How different designs target stability

One stablecoin can depend on an issuer holding reserves and redeeming eligible tokens. Another can be minted against onchain collateral and use liquidation rules. Other designs use incentives with different assumptions. The market price reflects how traders value those mechanisms and their ability to use them.

## What a holder can actually redeem

Selling on an exchange, swapping through a pool, and redeeming with an issuer are different routes. The conditions can include identity checks, minimum amounts, or available liquidity. Trace which asset and issuer are involved before assuming a particular price or redemption path.

## A small example of two prices

A pool might quote 0.99 units of the reference currency for one token while an eligible customer can redeem for one unit before fees. The gap can persist when minimum sizes, timing, or costs make redemption unattractive. Inspect both routes to understand which price is available to a particular holder.

## Following a dollar target through a trade

A stablecoin can aim for $1 while trading at a slightly different price on a DEX. Depending on the design, authorized redemption, collateral management or another mechanism can encourage the market price to return toward the target. Those mechanisms have different requirements and risks.

## Checking the date of reserve information

A reserve report covers month-end while a dashboard shows today’s circulating units. New issuance and redemptions between those dates can create an apparent gap. Match the reporting time and covered token versions, then check which assets can be converted to cash on the timetable promised for redemption.

## Further reading

- [Circle USDC terms](https://www.circle.com/legal/usdc-terms)
- [Ethereum stablecoin overview](https://ethereum.org/stablecoins/)
