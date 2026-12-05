---
term: "Hash Rate"
topic: "blockchain-basics"
definition: "The computational power used to mine and process transactions on a proof-of-work blockchain. Higher hash rates indicate more mining activity and network security, measured in hashes per second (H/s)."
---

Hash rate counts attempts per second, usually expressed with units such as terahashes per second. More attempts improve a miner’s odds over time, while the expected time between Bitcoin blocks also depends on the network’s difficulty target.

A miner trying more hash computations per second has more chances to find a valid [proof of work](../proof-of-work-pow/en.md). Network hash rate is typically estimated from the pace of block discovery and the current difficulty, since nodes cannot see every unsuccessful attempt.

## Relating attempts to time

A mining device checks candidate headers at a measurable pace. Suppose a device produces one out of every hundred attempts on a network. Given the same target for everyone, it has roughly one percent of the chance of finding each block. Short stretches can look very different because valid hashes arrive randomly.

## How to read the network estimate

An explorer cannot count every candidate a machine discarded. It can infer a rate from observed blocks, difficulty, and a time window. A burst of luck can make a short window appear to have more computing power than it does. Over longer windows, estimates become less noisy but respond more slowly when miners enter or leave.

## What a miner's share tells you

If a miner contributes about 1% of a network's hash rate, it has roughly a 1% chance of finding the next block under comparable conditions. Actual wins can cluster or go quiet for long periods. Hash rate measures attempts per second, while difficulty governs how rarely those attempts succeed.

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
