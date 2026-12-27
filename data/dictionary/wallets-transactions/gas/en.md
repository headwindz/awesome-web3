---
term: "Gas"
topic: "wallets-transactions"
definition: "Gas measures the work an Ethereum transaction consumes. Multiplying gas used by the effective gas price gives the execution fee."
---

Two calls each use 50,000 gas. At 20 gwei per gas the first costs 0.001 ETH. At 10 gwei the second costs 0.0005 ETH. The work stayed the same while its price halved.

[EVM](../../smart-contracts/evm-ethereum-virtual-machine/en.md) operations use different amounts of gas. Writing to storage generally requires more gas than simple arithmetic, so two transactions with similar visible outcomes can require different amounts of computation.

A receipt reports gas used and the effective gas price. Multiply them to find the execution fee. A rollup may also charge for publishing transaction data to its settlement layer.

<FeeCap />

## Why failed calls can cost money

Execution can reach a check that fails after the network has already done some work. The chain can roll back the state changes and still charge for gas consumed by the attempt. Check both the receipt's status and its gas figures when diagnosing a failed interaction. The fee records execution cost and the status records the outcome.

## Comparing two implementations

Version A uses 90,000 gas and version B uses 65,000 on the same input and starting state. At 20 gwei per gas the difference saves 0.0005 ETH per call. Test both empty and populated records because writing a new storage value can cost a different amount from updating an existing one.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
