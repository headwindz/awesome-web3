---
term: "Hard Fork"
topic: "governance"
definition: "A protocol change that permits blocks rejected under the previous rules."
---

A hard fork changes validation rules in a way that can make blocks accepted by upgraded nodes invalid to nodes using the old rules. A durable split requires participants to keep operating both versions.

A hard fork changes what blocks upgraded software accepts in a way old rules cannot follow. If participants adopt the new rules together, a single chain can continue. A lasting split occurs when both rule sets keep attracting participants, unlike a compatible [soft fork](../soft-fork/en.md) upgrade.

## Where compatibility breaks

A hard fork can introduce a block rule that older clients reject. Upgraded nodes can continue applying the new rules when activation arrives. Operators coordinating the upgrade aim to keep the network on a shared history after activation.

## When two histories persist

If groups continue to operate incompatible rules, both branches can survive as separate networks. An account or output can exist in their pre-split history, while subsequent transfers are evaluated on each branch. Users need to identify the network and its replay protections when reasoning about post-fork actions.

## Why an old client might stop following

Imagine an upgrade allows blocks larger than the old limit. Upgraded nodes can accept a qualifying larger block, while nodes enforcing the old rules reject it. If most users upgrade together, the network can continue on one branch. A lasting split requires participants to keep supporting incompatible histories.

## Further reading

- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
- [Ethereum history](https://ethereum.org/history/)
