---
term: "Mining"
topic: "blockchain-basics"
definition: "Mining is the process of trying different block headers until one hashes below the network’s target. Other nodes can check the result quickly."
---

Two miners start with the same pending payments and reach different results. Each can vary small details of its candidate block, giving it a fresh set of guesses to try.

In [proof-of-work](../proof-of-work-pow/en.md) mining, hardware repeatedly changes candidate data and hashes it. Finding an acceptable hash takes repeated attempts, while checking the winning result is much cheaper. That asymmetry lets nodes verify the claimed work.

<MiningShare />

## Why large amounts of computation go into a small proof

A miner has no shortcut to a winning hash. It changes candidate data, computes the hash, and compares the result with the target. Whoever receives the resulting block can verify the header in a small amount of work. The chain uses that difference to attach a costly, independently checkable signal to block production.

## What difficulty controls

If more mining capacity arrives while the target stays fixed, the network will usually find blocks faster for a while. Bitcoin periodically adjusts the difficulty using observed block timings. Each machine still faces a lottery on every attempt. The adjustment affects the expected rate for the network and does not schedule when any individual block will appear.

## Why miners join pools

An individual miner can do valid work for months without finding a block. A mining pool combines work from many miners and can pay members according to contributed shares. The pool smooths out payment timing, with payout rules and any fees set by the operator.

## Why a pool accepts so many shares

A pool sets an easier reporting threshold so workers can demonstrate progress between blocks. If one in a thousand reported shares is expected to meet the network target, five thousand shares imply about five blocks on average. The pool can measure contributions even during a stretch with no winning block.

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
