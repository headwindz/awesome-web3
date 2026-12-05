---
term: "Lightning Network"
topic: "networks-scaling"
definition: "A Bitcoin payment network that routes payments through channels whose balances can be updated offchain."
---

Two nodes fund a channel with a Bitcoin transaction and then exchange signed balance updates. A payment can hop across multiple channels when the route has enough available liquidity. Closing a channel settles its balances on Bitcoin.

Lightning routes payments through connected [state channels](../state-channel/en.md). Each hop needs enough liquidity in the payment direction, so a route can fail even when the payer has enough bitcoin in their own channel.

## Updating payment channels

A Lightning channel locks bitcoin using a base-chain transaction and allows participants to exchange updated payment states offchain. A payment may cross a route of channels between sender and recipient. Each hop needs enough liquidity in the direction the payment takes.

## What happens when a payment or channel fails

A routed payment can fail because the selected route lacks capacity or a peer is unavailable. Channel closure can settle on Bitcoin using the channel's rules. Opening, routing, and closing therefore involve different fee, liquidity, and timing considerations.

## Liquidity has a direction

A channel may hold bitcoin on both sides, while only the local balance available on one side can initially support a payment in a given direction. A route across several channels needs that capacity at each hop. A receiving wallet therefore has its own inbound liquidity to consider.

## Sending multiple payments through a channel

Two people fund a Lightning channel and exchange updated balances after each payment. A series of payments can update the channel without each one becoming a Bitcoin transaction. They can later close the channel and settle the final balances on Bitcoin. Payments can also route through other channels with enough available liquidity.

## Further reading

- [Lightning Network overview](https://lightning.network/)
- [Lightning technical summary](https://lightning.network/lightning-network-technical-summary.pdf)
