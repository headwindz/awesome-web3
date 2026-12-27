---
term: "Arbitrum"
topic: "networks-scaling"
definition: "Arbitrum is a family of scaling technologies that includes Arbitrum One, an optimistic rollup that executes transactions off Ethereum and settles them on Ethereum."
---

A shop receives ETH on Arbitrum One. Its Ethereum mainnet balance stays unchanged. To reconcile the sale, the shop needs the receipt and balance on the network where the customer paid.

Arbitrum One runs transactions on a separate execution layer and relies on Ethereum to settle its [optimistic rollup](../optimistic-rollup/en.md) results. A transaction can appear confirmed on Arbitrum before a canonical withdrawal back to Ethereum completes, because those steps have different security properties.

<BatchCost />

## Following a transaction across layers

On Arbitrum One, users submit transactions for execution on the rollup. A sequencer can report an ordering before the transaction data and state commitments reach Ethereum. An application can use the early result for responsiveness while checking stronger settlement evidence separately.

## Why a withdrawal has its own timeline

A canonical withdrawal back to Ethereum depends on the rollup's bridge and the rules for accepting state claims. A liquidity service can offer a separate transfer path with different fees and dependencies. Check the specific Arbitrum network and route because they can use different configurations.

## Following an action from Arbitrum One to Ethereum

A swap executed on Arbitrum One can appear in its explorer before its corresponding batch is published on Ethereum. A withdrawal through the canonical bridge follows a later settlement process and may have a challenge period. The application confirmation and the availability of funds on Ethereum are separate milestones.

## Why a fast exit has a price

A merchant can wait for a standard withdrawal or accept a liquidity provider’s advance on Ethereum. In the second case the provider pays from its own inventory and can recover funds later through the settlement process. Compare the amount delivered, the provider’s conditions and which party bears the delay if settlement takes longer.

## Further reading

- [Arbitrum introduction](https://docs.arbitrum.io/get-started/arbitrum-introduction)
- [Inside Arbitrum Nitro](https://docs.arbitrum.io/how-arbitrum-works/inside-arbitrum-nitro)
