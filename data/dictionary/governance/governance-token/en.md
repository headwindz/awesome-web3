---
term: "Governance Token"
topic: "governance"
definition: "A governance token gives holders a role in protocol decisions. Voting rules determine how holdings translate into influence."
---

A wallet holds 500 tokens today but held 300 when a proposal took its snapshot. With one vote per token at that snapshot, the later purchase adds no votes to this decision.

A governance token can confer votes over fees, grants, or upgrades. Its practical influence depends on how voting power is counted, who can submit proposals, and whether a [quorum](../quorum/en.md) must be met.

<VoteQuorum />

## What holding the token may let you do

A governance system can use token balances, delegated votes, or snapshots to decide who participates. A successful vote might change a risk parameter, fund a grant, or authorize an upgrade. The specific voting and execution contracts define the scope of that power.

## Voting power and ownership rights

A token's governance privileges depend on the protocol. Claims on revenue, treasury assets, or assets held by a company need separate evidence. Check how the system counts voting weight and whether another authority can override or delay execution.

## How voting power becomes a result

A protocol might count one vote per delegated token at a chosen block. Alice holds tokens today, but if she acquired them after the proposal's snapshot, they may not count for that vote. Eligibility, quorum, approval and execution all depend on the governance system's rules.

## Who can put a question to a vote?

A governor might require 10,000 delegated votes to submit a proposal. A member with 6,000 self-delegated votes can reach the threshold if others delegate another 4,000 before the relevant checkpoint. Winning still requires the participation and approval rules to be met when voting closes.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
