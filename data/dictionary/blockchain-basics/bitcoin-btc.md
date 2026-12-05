---
term: "Bitcoin (BTC)"
topic: "blockchain-basics"
definition: "A peer-to-peer payment network whose native asset is bitcoin, identified by the ticker BTC."
aliases: ["BTC"]
---

Bitcoin nodes verify transactions against shared rules, and miners use proof of work to propose blocks. The ledger tracks spendable transaction outputs. Wallets use keys to authorize spending those outputs. One BTC is divisible into 100 million satoshis.

Wallet software tracks spendable [UTXOs](../wallets-transactions/unspent-transaction-output-utxo.md) and combines them when making payments. Miners produce blocks, and nodes check their validity against Bitcoin's rules. BTC is the network's unit of value and can be displayed in smaller units called satoshis.

## What happens when you pay someone

A Bitcoin wallet selects unspent outputs it can authorize and creates new outputs for the recipient and usually for change. The difference between input and output totals becomes the fee. Once broadcast, peers can relay the transaction, miners may include it, and full nodes independently verify that it follows the rules.

## What confirmations tell a recipient

The first accepted block containing a transaction gives it one confirmation in the usual Bitcoin count. Each successor on the same branch adds another. Waiting for more confirmations raises confidence because replacing that history requires more accumulated work. A wallet balance, a pending notification, and a confirmed payment therefore describe distinct stages of a transfer.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
