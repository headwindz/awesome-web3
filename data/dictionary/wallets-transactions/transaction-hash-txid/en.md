---
term: "Transaction Hash (TxID)"
topic: "wallets-transactions"
definition: "A transaction hash, or transaction ID, identifies a transaction so you can look it up and check whether it was included and what happened."
aliases: ["Transaction ID","Tx Hash","TxID"]
---

Two transfers send the same amount to the same person a minute apart. Their transaction identifiers let the recipient match each payment to a separate invoice without guessing from the amount.

Two copies of the same signed transaction usually produce the same identifier on the same chain. To see whether it completed, use the hash to look up its [receipt](../transaction-receipt/en.md) or inclusion status on the intended network.

<Receipt />

## What the identifier can track

A wallet can compute or return a hash as soon as it has the relevant transaction data. You can use that hash to search an explorer for the right network. A result can move from pending to included. Ethereum users can then inspect the receipt to see execution status, which a hash alone cannot establish.

## What happens when a transaction changes

A replacement transaction generally has different signed contents, such as new fee fields, and therefore a different identifier. A wallet may group the old and new attempts because they concern the same payment or nonce. When reconciling an action, use the identifier actually included and check its recipient, result, and network.

## Why a transaction ID needs an output number

A Bitcoin payment service receives two outputs from the same transaction, both worth 8,000 sats. The transaction ID and amount are identical for the two credits. Pairing the ID with output indices zero and one lets the service track each independently and later determine which has been spent.

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Ethereum JSON-RPC transaction by hash reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionbyhash)
