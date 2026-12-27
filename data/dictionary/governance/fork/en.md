---
term: "Fork"
topic: "governance"
definition: "A fork occurs when blockchain history branches or participants adopt different versions of the rules. Some branches disappear as nodes converge."
---

Two blocks name the same parent. Nodes can briefly disagree about which child to follow even when everyone runs identical software. A split like this can disappear as more blocks arrive.

Two miners can create different valid blocks at the same height, creating a temporary fork. A [hard fork](../hard-fork/en.md) concerns incompatible validation rules. The same word describes both events, but their causes and consequences differ.

<RuleChange />

## A branch can emerge during routine operation

When two valid blocks extend the same parent, nodes can temporarily follow different tips. Their fork-choice rules may resolve the divergence as new blocks or votes arrive. This kind of fork can happen while everyone runs the same rules.

## Forks can also refer to rules or code

A planned protocol change can alter what nodes accept. A software repository can also be forked without creating a live blockchain. Ask which history, rules, or codebase is changing before assuming a second network or asset exists.

## Naming both branches precisely

If an explorer displays two blocks at the same height, record each block's hash along with the common parent. The height identifies where they compete and the hashes identify the branches. If the discussion is about a rules change, identify the activation rule and the software versions instead.

## Following two possible histories

Two miners can produce blocks that extend the same parent. The network can resolve that short-lived fork when one branch gains more work. A fork can also refer to a rules change or a copy of a codebase. Look for which of those objects split before interpreting a headline.

## Reconciling records after a lasting split

A payment recorded before two networks split can have the same transaction ID in both histories. Later spending can differ. An accounting system importing both chains should label each record with its network and define how to carry opening balances forward. Deduplicating solely by transaction ID loses context.

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum governance](https://ethereum.org/governance/)
