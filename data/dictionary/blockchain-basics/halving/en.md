---
term: "Halving"
topic: "blockchain-basics"
definition: "A scheduled reduction of the Bitcoin block subsidy to half its prior amount."
---

Bitcoin reduces the block subsidy at scheduled block heights. Transaction fees are separate, so a halving cuts the newly issued portion of a miner’s reward and leaves fee revenue dependent on demand for block space.

At a Bitcoin halving, the reward created by each new block falls by half at a scheduled [block height](../block-height/en.md). Miners can still collect transaction fees, so their total revenue per block does not follow the subsidy exactly.

## How the schedule reaches miners

A Bitcoin miner can claim a subsidy plus the fees from transactions in its block. Every full node can calculate the permitted subsidy from the block height. At a scheduled halving, an old-size subsidy would make the block invalid. This is why the issuance change takes effect as a consensus rule without a separate vote at the moment it occurs.

## What actually changes at the boundary

Suppose the allowed subsidy falls from four units to two in an illustrative network. If a particular block carries one unit in transaction fees, its gross reward falls from five units to three, given the same fees. Balances already held continue to count the same number of units. Revenue depends on fees and price as well as scheduled issuance.

## What changes in a miner's payout

Imagine a block subsidy falling from 8 coins to 4 at a scheduled height. A block with 1 coin in transaction fees would then pay 5 coins in total under the same fee assumptions. The change affects the new coins created per block. Balances that people already hold stay the same.

## Further reading

- [Bitcoin Core block subsidy implementation](https://github.com/bitcoin/bitcoin/blob/master/src/validation.cpp)
- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
