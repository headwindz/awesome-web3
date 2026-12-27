---
term: "Genesis Block"
topic: "blockchain-basics"
definition: "The genesis block starts a blockchain. Nodes use this shared starting point to check the history that follows."
---

Follow the parent link from any Bitcoin block. Eventually you reach height zero. A new node already knows which block belongs there, giving it a starting point for checking history.

The genesis block starts the chain and has no ordinary parent block. Nodes use the configured starting history as part of the identity of the network. A different genesis block generally means a different chain even if it uses the same [consensus mechanism](../consensus-mechanism/en.md).

<Parents />

## What a new node starts from

A node needs an agreed starting point before it can verify subsequent history. Network configuration gives it that starting point. The first ordinary block references the genesis block, and later blocks carry the link forward through their parents. The genesis data may also specify initial state in systems that begin with accounts or a starting validator set.

## Why similar networks can have different histories

A test network can share much of a production network's software and still have its own genesis and ledger. Funds on one chain do not appear on the other just because a wallet can display the same address. For developers starting a private chain, everyone who wants to join the same network needs compatible initial configuration.

## How a chain gets its starting point

When two operators start nodes using the same network configuration, both use the same genesis block or starting state as their anchor. A developer can give a private test network a different starting configuration, such as sample account balances. Its later blocks will belong to a separate chain.

## Checking a new node

A team testing a private chain can compare the genesis hash reported by two nodes before investigating missing transfers. Different hashes mean the nodes started with different histories. Matching hashes establish a common starting point, though later upgrades or forks can still leave the nodes following different tips.

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin Core chain parameters](https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp)
