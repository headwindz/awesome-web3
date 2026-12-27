---
term: "Hash Rate"
topic: "blockchain-basics"
definition: "Hash rate measures how many hash calculations miners attempt per second. It describes mining activity at the scale of a device, pool or network."
---

A miner doubles its computing speed while the rest of the network also doubles theirs. It now tries twice as many guesses per second but still has the same share of the race.

A miner trying more hash computations per second has more chances to find a valid [proof of work](../proof-of-work-pow/en.md). Network hash rate is typically estimated from the pace of block discovery and the current difficulty, since nodes cannot see every unsuccessful attempt.

<MiningShare />

## Relating attempts to time

A mining device checks candidate headers at a measurable pace. Suppose a device produces one out of every hundred attempts on a network. Given the same target for everyone, it has roughly one percent of the chance of finding each block. Short stretches can look very different because valid hashes arrive randomly.

## How to read the network estimate

An explorer cannot count every candidate a machine discarded. It can infer a rate from observed blocks, difficulty, and a time window. A burst of luck can make a short window appear to have more computing power than it does. Over longer windows, estimates become less noisy but respond more slowly when miners enter or leave.

## What a miner's share tells you

If a miner contributes about 1% of a network's hash rate, it has roughly a 1% chance of finding the next block under comparable conditions. Actual wins can cluster or go quiet for long periods. Hash rate measures attempts per second, while difficulty governs how rarely those attempts succeed.

## Estimating a pool’s daily output

At a constant 2% share of network hash rate, a pool expects about 2.88 blocks per 144 blocks found across the network. A day with one block is plausible. Compare several windows and the pool’s reported work before attributing a shortfall to machines going offline.

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
