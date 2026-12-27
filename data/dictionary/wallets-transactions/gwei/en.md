---
term: "Gwei"
topic: "wallets-transactions"
definition: "A gwei is one billionth of an ETH. Wallets use it to display prices per unit of gas without long strings of zeros."
---

A wallet quotes 25 gwei per gas. Multiply by 21,000 gas and you get 525,000 gwei. Dividing by a billion converts that fee to 0.000525 ETH.

A fee quote of 20 gwei per gas means 20 billion [wei](../wei/en.md) for each gas unit consumed. Gwei is a denomination of ether, while gas measures the work charged to the transaction.

<FeeCap />

## Why the units cancel

The wallet quotes a price in gwei per gas. Multiplying by gas used leaves an amount in gwei. One gwei is a billion wei and one ETH is a billion gwei, which is why the last step divides by a billion.

## Reading the right fee field

An Ethereum transaction may display a base fee, a maximum priority fee, and a maximum total fee per gas. Each can be denominated in gwei. The effective price on the receipt is the amount actually paid per gas, so use that together with gas used when reconciling the transaction's cost.

## Converting an RPC fee quote

An Ethereum RPC response can express a gas price as the hexadecimal quantity 0x3b9aca00. Converting to decimal gives 1,000,000,000 wei per gas, or one gwei per gas. Convert the numeric representation first and the denomination second. Treating the decimal integer as gwei inflates the estimate a billion times.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
