---
term: "Arbitrum"
topic: "networks-scaling"
definition: "An ecosystem of Ethereum scaling networks, including the Arbitrum One optimistic rollup."
---

Arbitrum One settles on Ethereum using the Nitro stack. Arbitrum Nova uses an AnyTrust design with a data availability committee, so the network name matters when comparing data availability guarantees.

Arbitrum One runs transactions on a separate execution layer and relies on Ethereum to settle its [optimistic rollup](../optimistic-rollup/en.md) results. A transaction can appear confirmed on Arbitrum before a canonical withdrawal back to Ethereum completes, because those steps have different security properties.

## Following a transaction across layers

On Arbitrum One, users submit transactions for execution on the rollup. A sequencer can report an ordering before the transaction data and state commitments reach Ethereum. An application can use the early result for responsiveness while checking stronger settlement evidence separately.

## Why a withdrawal has its own timeline

A canonical withdrawal back to Ethereum depends on the rollup's bridge and the rules for accepting state claims. A liquidity service can offer a separate transfer path with different fees and dependencies. Check the specific Arbitrum network and route because they can use different configurations.

## Following an action from Arbitrum One to Ethereum

A swap executed on Arbitrum One can appear in its explorer before its corresponding batch is published on Ethereum. A withdrawal through the canonical bridge follows a later settlement process and may have a challenge period. The application confirmation and the availability of funds on Ethereum are separate milestones.

## Further reading

- [Arbitrum introduction](https://docs.arbitrum.io/get-started/arbitrum-introduction)
- [Inside Arbitrum Nitro](https://docs.arbitrum.io/how-arbitrum-works/inside-arbitrum-nitro)
