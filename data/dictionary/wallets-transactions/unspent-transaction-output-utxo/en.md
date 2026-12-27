---
term: "Unspent Transaction Output (UTXO)"
topic: "wallets-transactions"
definition: "An unspent transaction output (UTXO) is an amount from an earlier transaction that remains available to spend. Spending it consumes the whole output and can create change."
aliases: ["UTXO","Unspent Output"]
---

Your wallet has separate outputs of 4,000 and 7,000 sats. To pay 9,000 with a 500-sat fee it spends both, returning 1,500 sats as a fresh output you control.

<ChangeOutput />

If a wallet spends a 3-unit UTXO to pay 2 units, it can create one output for the recipient and a change output for itself, with inputs minus outputs covering any fee. Those outputs are independently spendable in later [transactions](../transaction/en.md).

## Reconciling both sides of the payment

The inputs total 11,000 sats. The two new outputs total 10,500 sats, leaving 500 as the fee. The wallet must consume both old outputs in full, so the 1,500 sats coming back to you have a new identity in the transaction history.

## Why wallet balance and inputs look different

A wallet adds its spendable outputs to show a balance. Its next transaction may use one large output or several small ones. More inputs can affect transaction size and fees. Explorers show these individual inputs and outputs, so a large input should not be mistaken for the amount paid to the recipient.

## How it works

1. **Select an input**: The wallet spends an existing output.
2. **Create new outputs**: One pays the recipient and another can return the change.
3. **Account for the fee**: The input value minus the output values is the transaction fee.

## Choosing between one input and many

One wallet holds a single 100,000 sat output. Another holds twenty outputs of 5,000 each. Funding an 80,000 sat payment plus fees from the second wallet requires at least seventeen inputs. With comparable script types the extra inputs increase transaction size, so the same fee rate produces a larger total fee.

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin transaction costs](https://developer.bitcoin.org/devguide/payment_processing.html)
