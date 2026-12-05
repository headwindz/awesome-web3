---
term: "Transaction Receipt"
topic: "wallets-transactions"
definition: "An Ethereum record describing the result of a transaction included in a block."
aliases: ["Tx Receipt"]
---

A receipt gives the block reference, execution status, gas used, and any surviving event logs. A failed transaction can have a receipt and consume gas. The receipt appears after inclusion and refers to a particular block, so an application may still wait for finality.

A receipt can show that a transaction was included but failed. It records execution information such as gas used and [logs](../../smart-contracts/event-log/en.md) that survived execution, whereas the signed transaction records what the sender asked to do.

## Where to look after inclusion

The Ethereum receipt associates the transaction with a block and reports execution status, gas used, and logs. For a swap, the submitted call describes what the sender requested. The receipt and resulting state show what happened. This is how an explorer can report a failed execution even though the transaction has a block number and paid a fee.

## Why applications read logs

If a token contract emits an event during successful execution, the log can help an application identify a transfer. A log is structured data emitted by a particular contract, so the contract address and event type matter. The receipt belongs to a block, and an application that needs settlement assurance also checks whether that block remains accepted.

## Checking success and effects after execution

A receipt can show that a transaction used gas and failed, even though it was included in a block. For a successful contract call, its event logs may show the token transfers or approvals the contract emitted. Read the status and logs together to understand the outcome.

## Further reading

- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
