---
term: "Base Fee"
topic: "wallets-transactions"
definition: "Ethereum’s base fee is the minimum price per unit of execution gas in a block. It adjusts with demand and the network burns the amount paid."
aliases: ["Gas Base Fee"]
---

Suppose the base fee is 18 gwei per gas and your effective tip is 2. Of the 20 gwei paid per gas, Ethereum burns 18 and sends 2 to the block’s fee recipient.

Ethereum adjusts the base fee based on how full recent blocks are relative to a target. A transaction must be able to cover the current base fee to be included. The [priority fee](../priority-fee/en.md) serves a separate role.

<FeeCap />

## How one block influences the next

Ethereum compares the previous block's gas use with a target. Blocks above target push the base fee upward, and blocks below target push it downward under the protocol formula. An individual wallet can set a price ceiling, but the block's base fee comes from the shared rule and applies to eligible transactions in that block.

## How the base fee appears on a receipt

If the base fee is 20 gwei and the effective tip is 2 gwei, a transaction pays 22 gwei per unit of execution gas in this example. The base-fee portion is burned and the tip is credited as defined by the protocol. The maximum fee is a cap and can be greater than the actual price.

## What part of the Ethereum fee changes with demand

If a transaction uses 21,000 gas and the block's base fee is 20 gwei per gas, the base-fee portion is 420,000 gwei, or 0.00042 ETH. Ethereum burns that portion. A priority fee, when paid, is a separate component of the execution fee.

## How a fee cap delays inclusion

Suppose the base fee is 80 gwei and a full Ethereum block raises the next base fee by 12.5% to 90. A pending transaction capped at 85 cannot enter that next block even with a generous tip setting. The base fee must fall within the cap or the sender must replace the transaction.

## Further reading

- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
- [Ethereum gas and fee guide](https://ethereum.org/developers/docs/gas/)
