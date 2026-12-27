---
term: "Priority Fee"
topic: "wallets-transactions"
definition: "A priority fee is the tip per unit of gas paid for including an Ethereum transaction. The total fee cap can reduce the tip below the offered maximum."
aliases: ["Tip","Max Priority Fee Per Gas"]
---

Your fee cap is 30 gwei per gas and your tip cap is 3. With a base fee of 29, only 1 gwei per gas remains for the tip. Both caps matter.

A sender can offer an inclusion tip on top of the [base fee](../base-fee/en.md). In Ethereum's fee model, the effective tip is bounded by the sender's settings and by what remains under their maximum fee after paying the base fee.

<FeeCap />

## When the full tip fits

Keep both caps fixed and let the base fee fall to 25 gwei. The total cap now leaves room for 5 gwei, but the tip cap limits payment to 3. The resulting price is 28 gwei per gas, two below the total cap.

## What the incentive buys

The tip can make an eligible transaction more attractive for inclusion, while producer policy and competing transactions can still affect ordering. An included contract call may revert for reasons unrelated to priority. Use the transaction receipt to verify the result and actual effective price after checking the wallet's fee estimate.

## Calculating the proposer’s share

An Ethereum receipt shows an effective gas price of 32 gwei. The inclusion block lists a base fee of 30. The difference of two gwei times 60,000 gas used gives a tip of 120,000 gwei, or 0.00012 ETH. The signed tip cap may have been higher than the amount actually paid.

## Further reading

- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
- [Ethereum gas and fee guide](https://ethereum.org/developers/docs/gas/)
