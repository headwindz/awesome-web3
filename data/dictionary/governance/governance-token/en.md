---
term: "Governance Token"
topic: "governance"
definition: "A token whose balance can give holders or their delegates voting weight in a protocol."
---

Governance may use a token’s recorded voting power at a particular block or timestamp. Proposal rules can also require a minimum voting weight, a quorum, and a delay before execution. The token’s governance powers depend on which decisions the system actually gives to voters.

A governance token can confer votes over fees, grants, or upgrades. Its practical influence depends on how voting power is counted, who can submit proposals, and whether a [quorum](../quorum/en.md) must be met.

## What holding the token may let you do

A governance system can use token balances, delegated votes, or snapshots to decide who participates. A successful vote might change a risk parameter, fund a grant, or authorize an upgrade. The specific voting and execution contracts define the scope of that power.

## Voting power and ownership rights

A token's governance privileges depend on the protocol. Claims on revenue, treasury assets, or assets held by a company need separate evidence. Check how the system counts voting weight and whether another authority can override or delay execution.

## How voting power becomes a result

A protocol might count one vote per delegated token at a chosen block. Alice holds tokens today, but if she acquired them after the proposal's snapshot, they may not count for that vote. Eligibility, quorum, approval and execution all depend on the governance system's rules.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
