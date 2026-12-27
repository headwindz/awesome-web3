---
term: "Revert"
topic: "smart-contracts"
definition: "A revert undoes changes made by a failing contract call. The sender still pays for gas already consumed in an included transaction."
aliases: ["Execution Reverted"]
---

A checkout marks a seat sold, then discovers the payment failed. If the checkout call reverts, the seat becomes available again. A later failure can undo an earlier write within the same call.

<FuelBudget />

## Where the rollback stops

Suppose the checkout calls a separate discount service before taking payment. That service reverts because a coupon has expired. Its changes and logs disappear. If the checkout catches the failure and the customer has authorized the full price, it can continue without the discount. Otherwise it can let the failure unwind the booking.

## Checking the booking

The transaction [receipt](../../wallets-transactions/transaction-receipt/en.md) reports the top-level result. A successful receipt can coexist with a failed discount call. Check the booking record or confirmation event to see which price applied.

If the whole transaction reverts, the sender still pays for gas consumed. A REVERT instruction can return unused gas and error data to the caller, which helps explain why a rejected booking can cost less than its gas limit.

## When a failed call is caught

A distributor calls a recipient contract that rejects payment. If the distributor catches the failure and records a pending claim, the outer transaction can succeed. The rejected call’s state changes disappear while the pending claim survives. Check the distributor’s accounting before interpreting a successful receipt as a completed payment.

## Further reading

- [EIP-140 REVERT instruction specification](https://eips.ethereum.org/EIPS/eip-140)
- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Solidity error handling and external calls](https://docs.soliditylang.org/en/latest/control-structures.html)
