---
term: "Base Fee"
topic: "wallets-transactions"
definition: "The protocol-set minimum price per unit of execution gas in an Ethereum block."
aliases: ["Gas Base Fee"]
---

The protocol uses the previous block’s gas consumption relative to a target to set the next base fee. Above-target blocks raise the fee and below-target blocks lower it. Ethereum burns the execution base fee paid by included transactions, and the priority fee is paid separately. Blob gas has its own fee market.

Ethereum adjusts the base fee based on how full recent blocks are relative to a target. A transaction must be able to cover the current base fee to be included. The [priority fee](../priority-fee/en.md) serves a separate role.

## How one block influences the next

Ethereum compares the previous block's gas use with a target. Blocks above target push the base fee upward, and blocks below target push it downward under the protocol formula. An individual wallet can set a price ceiling, but the block's base fee comes from the shared rule and applies to eligible transactions in that block.

## How the base fee appears on a receipt

If the base fee is 20 gwei and the effective tip is 2 gwei, a transaction pays 22 gwei per unit of execution gas in this example. The base-fee portion is burned and the tip is credited as defined by the protocol. The maximum fee is a cap and can be greater than the actual price.

## What part of the Ethereum fee changes with demand

If a transaction uses 21,000 gas and the block's base fee is 20 gwei per gas, the base-fee portion is 420,000 gwei, or 0.00042 ETH. Ethereum burns that portion. A priority fee, when paid, is a separate component of the execution fee.

## Further reading

- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
- [Ethereum gas and fee guide](https://ethereum.org/developers/docs/gas/)
