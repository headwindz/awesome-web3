---
term: "Soft Fork"
topic: "governance"
definition: "A rule change that makes some previously valid blocks invalid while letting older nodes accept blocks that follow the stricter rules."
---

A soft fork adds restrictions so blocks valid under the new rules can still satisfy old rules. An older node may accept the resulting history while lacking the additional checks enforced by upgraded nodes.

A soft fork tightens rules so blocks accepted by upgraded nodes remain acceptable under old rules. Upgraded nodes can reject some blocks that older nodes would accept. [Hard forks](../hard-fork/en.md) change compatibility in the other direction or introduce rules old nodes cannot follow.

## How the accepted set becomes smaller

A soft fork tightens validity rules. A block meeting the newer, stricter rules also meets the older rules, but older clients may still accept blocks upgraded nodes reject. Compatibility therefore depends on the direction in which the rules changed.

## Why activation still needs coordination

Once stricter rules apply, producers using older logic can build an incompatible block without realizing it. Activation mechanisms aim to manage that transition. An older client following upgraded blocks can still lack the ability to enforce the additional checks itself.

## How stricter rules can share a chain

Imagine old clients allow a broad set of transactions and an upgrade narrows that set. A block satisfying the stricter rules can still satisfy the old rules. Upgraded clients enforce the new restriction, while old clients may accept conflicting blocks that upgraded clients reject.

## Further reading

- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
- [BIP-9: Version bits deployment](https://bips.dev/9/)
