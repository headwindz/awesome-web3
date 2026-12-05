---
term: "Byzantine Fault Tolerance"
topic: "blockchain-basics"
definition: "The ability of a distributed system to reach consensus even when some nodes fail or act maliciously. This property is crucial for blockchain networks to maintain security and reliability in the presence of bad actors."
---

A Byzantine participant can send different stories to different peers. The classic PBFT design needs at least 3f + 1 replicas to tolerate f Byzantine faults, under the assumptions of that protocol.

A distributed system must account for participants that send conflicting information or fail to respond. A protocol's Byzantine fault tolerance depends on stated assumptions about faulty voting weight and network communication, and it shapes when [finality](../finality/en.md) can be reached.

## Why conflicting messages are hard to handle

Imagine several replicas maintaining the same account ledger. A faulty replica tells one group that a debit was approved and tells another that it was rejected. Waiting for every replica would let a single silent participant halt progress. Accepting a handful of messages could let two groups act on incompatible decisions. Quorum thresholds allow replicas to decide while requiring groups of voters to overlap.

## Safety and progress under different conditions

A protocol can preserve safety during a network partition by withholding a decision until enough participants can communicate. Progress is a separate property and depends on the network assumptions. When reading a fault threshold, check whether it counts machines or stake, then check what happens if enough participants are offline.

## Agreement when a participant lies

Imagine four participants using a protocol that requires three votes for a decision and is designed to handle one faulty participant. A liar can send contradictory messages, but the protocol's rules prevent a lone liar from creating two conflicting valid decisions. The exact guarantees depend on how votes, timing and network failures are handled.

## Further reading

- [Practical Byzantine Fault Tolerance](https://pdos.csail.mit.edu/archive/6.824-2009/papers/castro-practicalbft.pdf)
- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
