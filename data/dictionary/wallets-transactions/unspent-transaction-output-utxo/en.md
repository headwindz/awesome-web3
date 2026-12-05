---
term: "Unspent Transaction Output (UTXO)"
topic: "wallets-transactions"
definition: "A transaction output that remains available to spend under the rules attached to it."
aliases: ["UTXO","Unspent Output"]
---

A Bitcoin transaction consumes selected outputs in full, creates new outputs for recipients, and often returns the excess to a new change output. The difference between total inputs and total outputs becomes the transaction fee. Wallets calculate spendable balances by identifying UTXOs whose spending conditions they can satisfy.

If a wallet spends a 3-unit UTXO to pay 2 units, it can create one output for the recipient and a change output for itself, with inputs minus outputs covering any fee. Those outputs are independently spendable in later [transactions](../transaction/en.md).

## Making change from existing outputs

Suppose a Bitcoin wallet controls a 10,000-sat output and needs to pay 6,000 sats with a 500-sat fee. The transaction can consume the entire input, create a 6,000-sat output for the recipient, and return 3,500 sats as change. The original output becomes spent, and the new outputs can be spent under their own conditions.

## Why wallet balance and inputs look different

A wallet adds its spendable outputs to show a balance. Its next transaction may use one large output or several small ones. More inputs can affect transaction size and fees. Explorers show these individual inputs and outputs, so a large input should not be mistaken for the amount paid to the recipient.

## Paying with one output and receiving change

Suppose a wallet spends a 1 BTC output to pay 0.3 BTC and the fee is 0.001 BTC. The transaction can create one output for 0.3 BTC to the recipient and another for 0.699 BTC back to the sender. The original 1 BTC output becomes spent.

## How it works

1. **Select an input**: The wallet spends an existing output.
2. **Create new outputs**: One pays the recipient and another can return the change.
3. **Account for the fee**: The input value minus the output values is the transaction fee.

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
