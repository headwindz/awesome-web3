---
term: "Byzantine Fault Tolerance"
topic: "blockchain-basics"
definition: "Byzantine fault tolerance lets a distributed system keep its guarantees even when some participants lie or send conflicting messages, within the protocol’s fault limits."
---

Imagine four voters and a rule requiring three signatures. Any two groups of three overlap by at least two people. If only one can cheat, at least one honest voter would have to sign twice for conflicting decisions to pass.

A distributed system must account for participants that send conflicting information or fail to respond. A protocol's Byzantine fault tolerance depends on stated assumptions about faulty voting weight and network communication, and it shapes when [finality](../finality/en.md) can be reached.

<VoteOverlap />

## Why conflicting messages are hard to handle

Imagine several replicas maintaining the same account ledger. A faulty replica tells one group that a debit was approved and tells another that it was rejected. Waiting for every replica would let a single silent participant halt progress. Accepting a handful of messages could let two groups act on incompatible decisions. Quorum thresholds allow replicas to decide while requiring groups of voters to overlap.

## Safety and progress under different conditions

A protocol can preserve safety during a network partition by withholding a decision until enough participants can communicate. Progress is a separate property and depends on the network assumptions. When reading a fault threshold, check whether it counts machines or stake, then check what happens if enough participants are offline.

## Agreement when a participant lies

Imagine four participants using a protocol that requires three votes for a decision and is designed to handle one faulty participant. A liar can send contradictory messages, but the protocol's rules prevent a lone liar from creating two conflicting valid decisions. The exact guarantees depend on how votes, timing and network failures are handled.

## Why five votes out of seven matter

In a seven-replica system designed for two Byzantine faults, two groups of five share at least three members. Even if two sign conflicting statements, at least one honest replica belongs to both groups. A protocol that forbids honest replicas from approving conflicting values in the same round uses that overlap to protect a decision.

## Further reading

- [Practical Byzantine Fault Tolerance](https://pdos.csail.mit.edu/archive/6.824-2009/papers/castro-practicalbft.pdf)
- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
