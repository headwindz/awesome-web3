---
term: "Epoch"
topic: "blockchain-basics"
definition: "An epoch groups a run of slots or blocks into one period so a network can schedule duties and update rewards together."
---

Think of a timetable with numbered slots. If a proposer misses its turn, the clock keeps moving. An Ethereum epoch can therefore end with fewer blocks than slots.

An epoch groups smaller units of protocol time, such as slots. A [validator](../validator/en.md) may receive duties on an epoch schedule, while transactions can still be included at the finer slot or block cadence.

<SlotClock />

## How an epoch organizes validator work

In Ethereum proof of stake, a slot is a chance for a validator to propose a block. A slot can pass without a proposal. The epoch groups slots for duties and checkpoint voting, so a missed block leaves the clock running. An explorer may therefore report a block height, slot, and epoch that describe three different positions.

## Why epoch counts do not transfer across networks

A chain can use an epoch to rotate a committee, apply stake changes, or organize rewards. The relevant delay depends on the network and the event in question. When documentation says a state change takes effect in a future epoch, check what triggers that change and how the protocol defines its time boundary.

## Reading time in slots and epochs

Imagine a protocol that groups 32 slots into an epoch. Each slot gives an assigned validator an opportunity to propose a block. Several slots can pass without blocks, and the epoch still advances on the schedule. A blockchain can use the epoch boundary to update duties or evaluate votes.

## Finding a missed duty

Ethereum numbers slots from zero. Slot 100 falls in epoch 3, which covers slots 96 through 127. Even if nobody proposed a block at slot 99, slot 100 stays in the same epoch. An operator matching validator logs to assignments should count scheduled slots, including empty ones.

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
