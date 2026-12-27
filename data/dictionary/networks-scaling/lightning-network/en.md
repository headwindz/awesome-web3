---
term: "Lightning Network"
topic: "networks-scaling"
definition: "Lightning is a Bitcoin payment network that routes payments through channels. Participants update balances privately and can settle the result on Bitcoin."
---

Alice can pay Ben and Ben can pay Chen. A routed Lightning payment can link those channels so Alice pays Chen without opening a new channel directly with Chen.

Lightning routes payments through connected [state channels](../state-channel/en.md). Each hop needs enough liquidity in the payment direction, so a route can fail even when the payer has enough bitcoin in their own channel.

<RouteCapacity />

## Updating payment channels

A Lightning channel locks bitcoin using a base-chain transaction and allows participants to exchange updated payment states offchain. A payment may cross a route of channels between sender and recipient. Each hop needs enough liquidity in the direction the payment takes.

## What happens when a payment or channel fails

A routed payment can fail because the selected route lacks capacity or a peer is unavailable. Channel closure can settle on Bitcoin using the channel's rules. Opening, routing, and closing therefore involve different fee, liquidity, and timing considerations.

## Liquidity has a direction

A channel may hold bitcoin on both sides, while only the local balance available on one side can initially support a payment in a given direction. A route across several channels needs that capacity at each hop. A receiving wallet therefore has its own inbound liquidity to consider.

## Sending multiple payments through a channel

Two people fund a Lightning channel and exchange updated balances after each payment. A series of payments can update the channel without each one becoming a Bitcoin transaction. They can later close the channel and settle the final balances on Bitcoin. Payments can also route through other channels with enough available liquidity.

## Why a funded channel can fail to receive

In a simplified 100,000 sat channel, a shop has 90,000 on its side and its peer has 10,000. A single incoming payment of 20,000 cannot use that channel alone. Spending 15,000 through it moves liquidity toward the peer and can create enough inbound room, ignoring reserves and routing fees.

## Further reading

- [Lightning Network overview](https://lightning.network/)
- [Lightning technical summary](https://lightning.network/lightning-network-technical-summary.pdf)
