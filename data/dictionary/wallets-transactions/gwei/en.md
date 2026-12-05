---
term: "Gwei"
topic: "wallets-transactions"
definition: "A denomination of Ethereum's native currency (ETH), commonly used to measure gas prices. 1 Gwei equals 0.000000001 ETH (10^-9 ETH). Gas prices are typically expressed in Gwei for convenience."
---

One gwei is one billion wei. A fee quoted as 15 gwei usually means 15 gwei per unit of gas, so the total also depends on how much gas execution uses.

A fee quote of 20 gwei per gas means 20 billion [wei](../wei/en.md) for each gas unit consumed. Gwei is a denomination of ether, while gas measures the work charged to the transaction.

## Converting a quote to a fee

One gwei is one billion wei and one billionth of an ETH. A wallet often shows 30 gwei as a price per unit of gas. For an illustrative transfer using 21,000 gas at that effective price, the execution fee is 630,000 gwei, or 0.00063 ETH.

## Reading the right fee field

An Ethereum transaction may display a base fee, a maximum priority fee, and a maximum total fee per gas. Each can be denominated in gwei. The effective price on the receipt is the amount actually paid per gas, so use that together with gas used when reconciling the transaction's cost.

## Converting a fee quote into ETH

A wallet quotes 10 gwei per gas. At 21,000 gas used, that rate gives 210,000 gwei, or 0.00021 ETH. Gwei describes the fee rate when written per gas. The total fee also depends on the amount of gas used.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
