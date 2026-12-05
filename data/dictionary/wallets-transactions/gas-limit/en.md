---
term: "Gas Limit"
topic: "wallets-transactions"
definition: "The maximum units of gas a transaction or a block may use."
---

The transaction limit caps work the sender authorizes. Running out of gas can cause execution to fail while fees still apply. A separate block gas limit caps aggregate work across transactions in a block.

A wallet may estimate a [gas](../gas/en.md) limit before the transaction runs. The limit is a ceiling on execution units, while the fee settings determine what those units cost. Running out of gas can fail execution while still consuming fees.

## Setting a ceiling on execution

A wallet estimates the gas required by simulating the transaction against a recent state. The signed gas limit gives the network a ceiling. With an ordinary Ethereum transaction, unused gas stays unspent. If the call needs more than its limit, the execution fails and the affected state changes are rolled back.

## Why raising the limit may not help

A contract can revert because the user lacks an allowance or because an order has expired. Raising the gas limit addresses an execution budget problem. It cannot make an expired deadline pass the contract's check. Compare the error reason, estimated gas, and a real receipt before deciding whether a limit or the transaction's inputs need to change.

## Setting a cap on execution work

If a transaction has a gas limit of 100,000 but completes after using 60,000, the ordinary execution gas charge uses 60,000. If execution exhausts the top-level limit, the transaction fails and can still incur a fee. A complex contract action usually needs a higher limit than a simple ETH transfer.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
