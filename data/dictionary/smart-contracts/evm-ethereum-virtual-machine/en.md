---
term: "EVM (Ethereum Virtual Machine)"
topic: "smart-contracts"
definition: "The Ethereum Virtual Machine (EVM) runs contract bytecode. Given the same rules, inputs and starting state, nodes can independently compute the same result."
---

Thousands of computers run a ticket sale. Given the same earlier state, transaction and block context, they need the same answer about the last seat. The EVM supplies shared execution rules.

Every validating node needs to compute the same result when it executes the same transaction from the same starting state. The EVM defines that execution and charges [gas](../../wallets-transactions/gas/en.md) for operations so computation uses a bounded amount of network resources.

<FuelBudget />

## Executing the same instructions independently

EVM bytecode runs under rules for input, memory, storage, calls, and gas. Given the same state and transaction context, verifying nodes execute the same instructions and check the same output state. A developer usually writes in a higher-level language and compiles to this bytecode.

## EVM compatibility and different deployments

A compatible chain can support familiar instructions, contracts, and tooling. Network-specific features, deployed contracts, and accepted state can still differ. Check the target chain and supported protocol features before assuming that behavior from one deployment transfers to another.

## Why nodes agree on a contract call

A user sends the same signed transaction to several Ethereum nodes. When it appears in a block, each validating execution client applies the EVM rules to the same starting state and transaction order. A valid block must lead to the expected result, including changes to contract balances and storage.

## Why a counter needs storage

A contract reads a counter of seven from storage, adds one on the EVM stack and writes eight back. A later call can read eight because the write persisted. If the calculation stayed only in memory or on the stack, those temporary values would disappear when execution ended.

## Further reading

- [Ethereum Virtual Machine](https://ethereum.org/developers/docs/evm/)
- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
