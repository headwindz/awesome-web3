---
term: "Delegation"
topic: "governance"
definition: "Assigning governance voting power to another address under a protocol’s rules."
aliases: ["Vote Delegation","Voting Delegation"]
---

A governance token holder can delegate voting weight to themselves or a representative. In token voting systems such as OpenZeppelin’s Votes modules, delegation assigns the voting weight without transferring the token balance. A snapshot can establish how much delegated power counts for a proposal.

A token holder can delegate voting weight to a representative who follows proposals more closely. The delegate usually gains voting power under the governance contract, while ownership of the [governance tokens](../governance-token/en.md) can stay with the holder.

## Moving voting power without moving the token

In some token governance systems, the holder assigns voting weight to a delegate while keeping the tokens. The delegate uses that weight to vote under the system's rules. A snapshot can fix which delegation state counts for a particular proposal.

## Delegation in proof of stake

A staking network can use delegation to associate stake with a validator. Its rewards, custody, and penalties follow the chain's rules. Read whether delegation changes withdrawal authority and what happens when the chosen delegate stops participating.

## Giving someone your voting weight

Suppose an address holds 1,000 governance tokens and delegates its voting power to an active contributor. In a typical vote-delegation design, the delegate votes with that weight while the address still owns the tokens. A proposal may measure delegated power at a snapshot, so delegation after that point can count only for later votes.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
