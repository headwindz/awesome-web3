---
term: "Transaction Hash (TxID)"
topic: "wallets-transactions"
definition: "A hash-derived identifier used to look up a specific transaction."
aliases: ["Transaction ID","Tx Hash","TxID"]
---

A wallet or node can derive a transaction ID from the signed transaction before it is included. Search for the ID on the explorer for the network you used, then check the block, receipt status where available, and finality. Knowing the hash only identifies the transaction.

Two copies of the same signed transaction usually produce the same identifier on the same chain. To see whether it completed, use the hash to look up its [receipt](../transaction-receipt/en.md) or inclusion status on the intended network.

## What the identifier can track

A wallet can compute or return a hash as soon as it has the relevant transaction data. You can use that hash to search an explorer for the right network. A result can move from pending to included. Ethereum users can then inspect the receipt to see execution status, which a hash alone cannot establish.

## What happens when a transaction changes

A replacement transaction generally has different signed contents, such as new fee fields, and therefore a different identifier. A wallet may group the old and new attempts because they concern the same payment or nonce. When reconciling an action, use the identifier actually included and check its recipient, result, and network.

## Finding the version that actually landed

A wallet shares the hash of a pending payment, then broadcasts a replacement with updated fee settings. The replacement normally has a different hash. Check which hash was included and which network's explorer you are using before treating the original status as final.

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Ethereum JSON-RPC transaction by hash reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionbyhash)
