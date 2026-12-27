---
term: "Transaction"
topic: "wallets-transactions"
definition: "A transaction is an authorized request for a blockchain to perform an action, such as transferring funds or calling a contract."
aliases: ["Tx"]
---

A wallet displays “sent” as soon as it broadcasts a request. To learn whether the intended change happened, follow that request to its block and check the execution result.

A [digital signature](../digital-signature/en.md) lets the network check authorization, and the transaction payload specifies the requested change. Inclusion records the attempt, while a receipt can distinguish a successful execution from one that failed.

<Receipt />

## Authorization, inclusion, and result

An Ethereum transaction carries fields such as sender authorization, a nonce, a gas budget, and a destination. Broadcast makes it available to the network. Inclusion establishes its position in a block, then execution can either apply the intended changes or fail under the contract's rules. A receipt records which occurred.

## Why the model depends on the chain

A Bitcoin transaction consumes unspent outputs and creates new ones. An Ethereum transaction can ask the execution environment to call a contract or move native value between accounts. Each model gives users a way to verify payment, but the evidence is different. On Ethereum, token movements can come from contract events rather than the transaction's native value field.

## Reading what a signed action asks for

A wallet prepares a destination, amount and fee settings, then signs and broadcasts the transaction. A node can accept it into a pending pool before a producer includes it in a block. The later receipt shows whether execution succeeded under the chain's rules.

## How it works

1. **Authorize**: The wallet signs the transaction data with the appropriate key.
2. **Submit**: A node receives the signed transaction and can share it with the network.
3. **Include**: A block producer includes the transaction in a block. On Ethereum the receipt shows whether execution succeeded.
4. **Confirm**: The chain’s consensus rules determine confidence in the included block over time.

## Tracking an invoice through settlement

A checkout system creates an invoice before a wallet signs. It stores the broadcast identifier as an attempt, then checks the accepted transaction against the expected asset, recipient and amount. If the first attempt is replaced, the replacement can settle the same invoice. Keep fulfillment keyed to the invoice to avoid shipping twice.

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
