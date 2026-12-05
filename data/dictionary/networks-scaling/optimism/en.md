---
term: "Optimism"
topic: "networks-scaling"
definition: "An Ethereum scaling ecosystem that includes OP Mainnet and the open-source OP Stack."
---

OP Mainnet runs on Ethereum using the OP Stack. Other chains can run the same stack, so the software name alone does not identify which chain holds a balance or which withdrawal rules apply.

OP Mainnet uses an [optimistic rollup](../optimistic-rollup/en.md) design, while the OP Stack is the software framework other chains can use. Using the same framework does not make two chains share balances, transaction history, or configuration.

## OP Mainnet and the software stack

OP Mainnet is a specific rollup. The OP Stack is software that can be used to operate other chains. Shared software can give those chains similar development tools, while their bridges, operators, and deployed rules can still differ.

## Tracking a result to Ethereum

An interaction can obtain a receipt on OP Mainnet before the relevant data and claims settle on Ethereum. Withdrawals through the canonical route have their own lifecycle. Identify the chain and bridge involved before applying an estimate from another OP Stack network.

## A concrete way to track an action

Start with the OP Mainnet receipt for the call. If the action initiates a withdrawal, record the withdrawal identifier and then inspect the bridge's Ethereum-side status. These records show different milestones, so a completed call on the rollup can coexist with a withdrawal still waiting for settlement.

## Reading the name in a wallet or article

A wallet listing “OP Mainnet” refers to a specific Ethereum layer 2. An article discussing the OP Stack may refer to software used to build additional chains. Each chain has its own balances and transactions, even when the chains share parts of their technical design.

## Further reading

- [OP Stack specification](https://specs.optimism.io/protocol/overview.html)
- [OP Stack withdrawal specification](https://specs.optimism.io/protocol/withdrawals.html)
