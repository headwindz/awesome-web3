---
term: "Gas Limit"
topic: "wallets-transactions"
definition: "A gas limit caps how much gas a transaction can consume. If execution exhausts that budget, the transaction can fail and still cost money."
---

You allow a call up to 80,000 gas and its receipt reports 52,000 used. The remaining 28,000 measures unused room under the cap. The execution fee uses the 52,000 figure.

A wallet may estimate a [gas](../gas/en.md) limit before the transaction runs. The limit is a ceiling on execution units, while the fee settings determine what those units cost. Running out of gas can fail execution while still consuming fees.

<FuelBudget />

## Setting a ceiling on execution

A wallet estimates the gas required by simulating the transaction against a recent state. The signed gas limit gives the network a ceiling. With an ordinary Ethereum transaction, unused gas stays unspent. If the call needs more than its limit, the execution fails and the affected state changes are rolled back.

## Why raising the limit may not help

A contract can revert because the user lacks an allowance or because an order has expired. Raising the gas limit addresses an execution budget problem. It cannot make an expired deadline pass the contract's check. Compare the error reason, estimated gas, and a real receipt before deciding whether a limit or the transaction's inputs need to change.

## Reading the bill

At 20 gwei per gas, the 52,000 units actually used cost 1,040,000 gwei, or 0.00104 ETH. Multiplying by 80,000 instead would give the cost of using the entire allowance at that price.

## Why an estimate can go stale

A contract loops over a queue. A simulation estimates 75,000 gas for three items. Before inclusion, two more items arrive and the call needs 110,000. A limit of 90,000 now runs out. A batch function that accepts a maximum item count makes the workload easier to bound.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
