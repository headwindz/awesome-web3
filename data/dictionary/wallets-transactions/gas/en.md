---
term: "Gas"
topic: "wallets-transactions"
definition: "The unit that measures work done by Ethereum transactions and smart contract execution."
---

On Ethereum, using 21,000 gas at an effective price of 20 gwei per gas costs 0.00042 ETH. Rollups can also charge for publishing data to their settlement layer.

[EVM](../../smart-contracts/evm-ethereum-virtual-machine/en.md) operations use different amounts of gas. Writing to storage generally requires more gas than simple arithmetic, so two transactions with similar visible outcomes can require different amounts of computation.

## Work and price are separate quantities

Consider a contract call that uses 50,000 gas and pays 20 gwei per gas. The execution fee is 1,000,000 gwei, or 0.001 ETH. A different call can use less gas even in the same block. A later block with different fee conditions can cost more for exactly the same amount of work.

## Why failed calls can cost money

Execution can reach a check that fails after the network has already done some work. The chain can roll back the state changes and still charge for gas consumed by the attempt. Check both the receipt's status and its gas figures when diagnosing a failed interaction. The fee records execution cost and the status records the outcome.

## Two numbers behind an Ethereum fee

Suppose a transaction uses 50,000 gas and the effective price is 20 gwei per gas. Its execution fee is 1,000,000 gwei, or 0.001 ETH. Gas used measures work. The price per gas converts that work into a fee, and chains can charge other components depending on the transaction.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
