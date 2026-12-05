---
term: "Proof of Work (PoW)"
topic: "blockchain-basics"
definition: "A mechanism that makes block production require costly computation while keeping the result easy to verify."
---

Bitcoin nodes compare valid branches by cumulative expected work. A fork with more blocks can still lose if those blocks add up to less work because they were mined at lower difficulty.

Miners search for hashes that satisfy a target. Nodes can check the result cheaply and compare valid histories by accumulated work. A network with a higher [hash rate](../hash-rate/en.md) generates more attempts under the same time budget.

## From a target to cumulative work

A block header is acceptable when its hash falls below the required target. A smaller target makes acceptable hashes rarer, so the associated block represents more expected work. Nodes use the protocol's calculation for each valid block and add that work across a branch. The resulting sum gives each node the same basis for comparing histories it knows about.

## Where validation draws the boundary

An attacker could invest computing power in a branch that creates coins beyond the allowed reward. Full nodes would reject the invalid block before comparing the branch's work. Computing power can influence which valid transactions appear and in what history. It cannot supply someone else's signature or change the rules that an independent node enforces.

## Why work is slow to find and quick to check

In a toy network, a miner could search for a hash starting with four zeroes by changing a value and trying again. A node can check a successful attempt with one hash calculation. Real networks compare the hash as a number with a target, which the protocol can adjust over time.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
