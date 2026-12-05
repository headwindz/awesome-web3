---
term: "Revert"
topic: "smart-contracts"
definition: "An EVM rollback of changes made during a failed call."
aliases: ["Execution Reverted"]
---

An explicit REVERT instruction can return error data to the caller. A caller may handle a nested call’s failure and continue. When the top-level transaction reverts, its application-level changes and logs are discarded, while the included transaction can still consume gas and produce a receipt with failed status.

A revert rolls back changes in the failing call. If an outer contract catches that failure, it can continue its own execution. If the top-level transaction fails, its [receipt](../../wallets-transactions/transaction-receipt/en.md) records failure and the sender generally still pays for gas used.

## What happens to state changes

A contract can revert when a caller violates a requirement or when a downstream call fails. State changes in the reverted call are discarded. A caller can sometimes handle a failed subcall, so seeing an internal revert does not always mean the outer transaction failed.

## Why the receipt still matters

A failed top-level execution can be included in a block and consume gas. A simulation can help identify a cause before broadcast, but the relevant chain state can change. Check the receipt status and, when available, the reported error or execution trace to understand the actual outcome.

## What survives a failed contract call?

A contract starts a sequence of updates but discovers a required condition is false. A revert rolls back the updates from that call. If the failure reaches the top level, the transaction reports failure and its state changes roll back. The sender can still pay gas for execution already performed.

## Further reading

- [EIP-140 REVERT instruction specification](https://eips.ethereum.org/EIPS/eip-140)
- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
