---
term: "Event Log"
topic: "smart-contracts"
definition: "An event log is a record a contract emits during execution. Apps read logs from transaction receipts to track activity such as token transfers."
aliases: ["Transaction Log"]
---

A ticket changes hands twice. Asking the contract for its current owner gives one name. Reading both transfer logs also reveals the intermediate owner.

A token can emit a Transfer log after updating balances. An explorer decodes the fields using the contract's [ABI](../abi-application-binary-interface/en.md). Application code can index those logs, while the contract's actual state still determines the current balance.

<TicketHistory />

## Where a transfer notification lives

A contract can emit an event during execution with indexed topics and other encoded fields. Logs from successful execution appear in the transaction receipt. An indexer can filter by contract address and topics to build a history for a particular event or account.

## Why logs need interpretation

The log carries information declared by its emitting contract. A token-like event can be emitted by different contracts, so check the emitter and ABI. Logs can also be displaced by a chain reorganization. Applications that act on an event should account for the settlement status of the underlying block.

## Following a transfer into an explorer

A token contract updates balances and emits a Transfer event during a successful transaction. An indexer reads that event and uses it to build an address's activity feed. The event helps observers track what the contract reported. A balance query reads the contract's current state directly.

## Indexing several transfers in one call

A payout transaction emits three Transfer events from the same token contract. A database keyed only by transaction hash would overwrite two records. Include the log index and chain identity, and save the block hash so the importer can remove records if that block later leaves the canonical chain.

## Further reading

- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Solidity ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
