---
term: "Ethereum"
topic: "networks-scaling"
definition: "A public blockchain that runs smart contracts and uses ether (ETH) as its native asset."
---

An Ethereum transfer can invoke contract code as well as move ETH. The execution layer handles the resulting state change, while the consensus layer coordinates which valid history the network follows.

Ethereum maintains shared account and contract state, and users send transactions to change it. The [EVM](../../smart-contracts/evm-ethereum-virtual-machine/en.md) executes contract instructions while Ethereum's consensus rules determine which blocks of state changes become accepted history.

## What happens when a contract is called

A wallet prepares a transaction, validators participate in agreeing on blocks, and execution clients run the included instructions. Contract code can update state or call other contracts. Nodes verify the resulting execution, which lets applications inspect a common ledger without relying on a particular app server for its account records.

## Ethereum and the networks that build on it

A wallet may support Ethereum mainnet and several rollups. Rollups can execute their own transactions and use Ethereum for data or settlement under defined contracts. Track which chain performed the execution and which chain supplies settlement evidence when interpreting fees or finality.

## Separating ETH from a contract balance

A wallet on Ethereum can hold ETH and several tokens at one address. The network tracks ETH as the native asset and uses it for gas. Token contracts maintain their own balances, so an address can own a token while lacking the ETH needed for a standard transaction.

## Further reading

- [What is Ethereum?](https://ethereum.org/what-is-ethereum/)
- [Ethereum’s Merge](https://ethereum.org/roadmap/merge/)
