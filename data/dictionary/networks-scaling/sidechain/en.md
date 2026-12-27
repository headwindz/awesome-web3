---
term: "Sidechain"
topic: "networks-scaling"
definition: "A sidechain connects to another blockchain through a bridge while relying on its own consensus to validate transactions."
---

A sidechain stops producing blocks while its parent network runs normally. New payments on the sidechain still have to wait for its own block producers to resume.

A sidechain validates its own blocks and can connect to another chain through a [bridge](../bridge/en.md). Moving assets to it can introduce reliance on its own validators and bridge rules even when it supports the same wallet or contract tooling as the base chain.

<Sidechain />

## Separating consensus from connectivity

A sidechain runs its own consensus and can connect to another chain through a bridge. Bridge contracts move or represent claims across the boundary. If the sidechain's validators accept a disputed history, the main chain does not automatically recalculate the sidechain's transactions.

## What compatibility does and does not cover

An EVM-compatible sidechain can run familiar contract code and wallet interfaces. Its validator set, assets, and exit assumptions still need separate review. Check the bridge's verification path if your ability to withdraw depends on the state of the sidechain.

## Where a bridged token's claim lives

Suppose a bridge holds assets on a base chain and issues a representation on a sidechain. The holder can move that representation within the sidechain under its own rules. Retrieving the original asset depends on the base-chain bridge accepting the evidence required for release.

## Moving assets between two consensus systems

A sidechain can handle transactions with its own validators. A bridge between it and another chain follows rules for deciding whether a deposit or withdrawal occurred. A user must consider both the sidechain's consensus and the bridge's verification rules when deciding how much to trust a transfer.

## What happens during a sidechain halt?

A bridge locks funds on Ethereum and releases them after receiving evidence of a burn on a sidechain. If the sidechain stops producing blocks before the burn, Ethereum can continue processing unrelated transfers. Recovering the locked funds depends on whether the bridge provides a separate exit procedure for that situation.

## Further reading

- [Ethereum sidechains](https://ethereum.org/developers/docs/scaling/sidechains/)
- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
