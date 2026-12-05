---
term: "Priority Fee"
topic: "wallets-transactions"
definition: "The part of an Ethereum transaction’s per-gas price paid to the block’s fee recipient as an incentive for inclusion."
aliases: ["Tip","Max Priority Fee Per Gas"]
---

A type-2 transaction sets both a maximum priority fee and a maximum total fee per gas. The effective tip is the smaller of the priority cap and what remains of the total cap after the base fee. A transaction must cover the block’s base fee to be included.

A sender can offer an inclusion tip on top of the [base fee](../base-fee/en.md). In Ethereum's fee model, the effective tip is bounded by the sender's settings and by what remains under their maximum fee after paying the base fee.

## The cap can shrink the effective tip

Suppose a transaction offers a maximum tip of 3 gwei and sets a total cap of 25 gwei. When the base fee is 24 gwei, only 1 gwei of room remains for the tip. If the base fee rises above the total cap, the transaction cannot be included under those terms.

## What the incentive buys

The tip can make an eligible transaction more attractive for inclusion, while producer policy and competing transactions can still affect ordering. An included contract call may revert for reasons unrelated to priority. Use the transaction receipt to verify the result and actual effective price after checking the wallet's fee estimate.

## How a fee cap limits the tip

Suppose a block's base fee is 20 gwei, the user's priority fee cap is 3 gwei and the maximum overall fee is 22 gwei per gas. The effective tip can be only 2 gwei per gas because the base fee already uses 20 of the allowed 22.

## Further reading

- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
- [Ethereum gas and fee guide](https://ethereum.org/developers/docs/gas/)
