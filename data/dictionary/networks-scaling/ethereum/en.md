---
term: "Ethereum"
topic: "networks-scaling"
definition: "Ethereum is a blockchain that runs smart contracts and settles transactions. Its native asset, ether (ETH), pays for computation and secures consensus through staking."
---

Two people try to buy the last ticket from an Ethereum contract. Both see one ticket available. Once the first purchase updates the count, the second call encounters a sold-out show.

Ethereum maintains shared account and contract state, and users send transactions to change it. The [EVM](../../smart-contracts/evm-ethereum-virtual-machine/en.md) executes contract instructions while Ethereum's consensus rules determine which blocks of state changes become accepted history.

<TransactionOrder />

## What happens when a contract is called

A wallet prepares a transaction, validators participate in agreeing on blocks, and execution clients run the included instructions. Contract code can update state or call other contracts. Nodes verify the resulting execution, which lets applications inspect a common ledger without relying on a particular app server for its account records.

## Ethereum and the networks that build on it

A wallet may support Ethereum mainnet and several rollups. Rollups can execute their own transactions and use Ethereum for data or settlement under defined contracts. Track which chain performed the execution and which chain supplies settlement evidence when interpreting fees or finality.

## Separating ETH from a contract balance

A wallet on Ethereum can hold ETH and several tokens at one address. The network tracks ETH as the native asset and uses it for gas. Token contracts maintain their own balances, so an address can own a token while lacking the ETH needed for a standard transaction.

## Why operators monitor two clients

An Ethereum execution client checks contract calls and computes the resulting state. A consensus client follows validator votes and identifies the chain head. If the connection between them fails, a local application may still read old balances. Compare the block number and timestamp with the consensus client’s sync status before trusting a fresh-looking response.

## Further reading

- [What is Ethereum?](https://ethereum.org/what-is-ethereum/)
- [Ethereum’s Merge](https://ethereum.org/roadmap/merge/)
- [Ethereum clients and node architecture](https://ethereum.org/developers/docs/nodes-and-clients/)
