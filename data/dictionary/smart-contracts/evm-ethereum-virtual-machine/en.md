---
term: "EVM (Ethereum Virtual Machine)"
topic: "smart-contracts"
definition: "The runtime environment for smart contracts on Ethereum and EVM-compatible blockchains. The EVM executes smart contract code and ensures consistent behavior across all nodes in the network."
---

Ethereum nodes use the EVM to execute contract bytecode and compute the same state transition from the same inputs. EVM-compatible networks can reuse much of this tooling while maintaining separate accounts, balances, and histories.

Every validating node needs to compute the same result when it executes the same transaction from the same starting state. The EVM defines that execution and charges [gas](../../wallets-transactions/gas/en.md) for operations so computation uses a bounded amount of network resources.

## Executing the same instructions independently

EVM bytecode runs under rules for input, memory, storage, calls, and gas. Given the same state and transaction context, verifying nodes execute the same instructions and check the same output state. A developer usually writes in a higher-level language and compiles to this bytecode.

## EVM compatibility and different deployments

A compatible chain can support familiar instructions, contracts, and tooling. Network-specific features, deployed contracts, and accepted state can still differ. Check the target chain and supported protocol features before assuming that behavior from one deployment transfers to another.

## Why nodes agree on a contract call

A user sends the same signed transaction to several Ethereum nodes. When it appears in a block, each validating execution client applies the EVM rules to the same starting state and transaction order. A valid block must lead to the expected result, including changes to contract balances and storage.

## Further reading

- [Ethereum Virtual Machine](https://ethereum.org/developers/docs/evm/)
- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
