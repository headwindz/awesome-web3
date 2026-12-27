---
term: "Soft Fork"
topic: "governance"
definition: "A soft fork tightens consensus rules. Blocks that satisfy the new restrictions remain acceptable to older nodes."
---

Imagine lowering a block size cap from two units to one. Every block within the new cap also fits the old one. Older nodes can accept those blocks without enforcing the tighter limit themselves.

A soft fork tightens rules so blocks accepted by upgraded nodes remain acceptable under old rules. Upgraded nodes can reject some blocks that older nodes would accept. [Hard forks](../hard-fork/en.md) change compatibility in the other direction or introduce rules old nodes cannot follow.

<RuleChange />

## How the accepted set becomes smaller

A soft fork tightens validity rules. A block meeting the newer, stricter rules also meets the older rules, but older clients may still accept blocks upgraded nodes reject. Compatibility therefore depends on the direction in which the rules changed.

## Why activation still needs coordination

Once stricter rules apply, producers using older logic can build an incompatible block without realizing it. Activation mechanisms aim to manage that transition. An older client following upgraded blocks can still lack the ability to enforce the additional checks itself.

## How stricter rules can share a chain

Imagine old clients allow a broad set of transactions and an upgrade narrows that set. A block satisfying the stricter rules can still satisfy the old rules. Upgraded clients enforce the new restriction, while old clients may accept conflicting blocks that upgraded clients reject.

## What a version bit signals

Under Bitcoin’s BIP 9 design, miners signal readiness in block versions during a defined period. Crossing the threshold can lock in the change before enforcement starts. An operator deciding when to test a formerly valid transaction must distinguish the locked-in period from the later active period.

## Further reading

- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
- [BIP-9: Version bits deployment](https://bips.dev/9/)
