---
term: "Epoch"
topic: "blockchain-basics"
definition: "A unit of time in a blockchain network, often defined by a specific number of blocks. In Ethereum, an epoch consists of 32 slots (approximately 6.4 minutes). Epochs are used for validator rotation and finality."
---

On Ethereum proof of stake, 32 slots make an epoch. Validators vote on checkpoints at epoch boundaries as part of the finality process. Other chains use the same word for intervals with different lengths and purposes.

An epoch groups smaller units of protocol time, such as slots. A [validator](../validator/en.md) may receive duties on an epoch schedule, while transactions can still be included at the finer slot or block cadence.

## How an epoch organizes validator work

In Ethereum proof of stake, a slot is a chance for a validator to propose a block. A slot can pass without a proposal. The epoch groups slots for duties and checkpoint voting, so a missed block leaves the clock running. An explorer may therefore report a block height, slot, and epoch that describe three different positions.

## Why epoch counts do not transfer across networks

A chain can use an epoch to rotate a committee, apply stake changes, or organize rewards. The relevant delay depends on the network and the event in question. When documentation says a state change takes effect in a future epoch, check what triggers that change and how the protocol defines its time boundary.

## Reading time in slots and epochs

Imagine a protocol that groups 32 slots into an epoch. Each slot gives an assigned validator an opportunity to propose a block. Several slots can pass without blocks, and the epoch still advances on the schedule. A blockchain can use the epoch boundary to update duties or evaluate votes.

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
