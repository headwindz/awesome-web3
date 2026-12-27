---
term: "Delegation"
topic: "governance"
definition: "Delegation lets a holder assign voting power to a representative while retaining ownership of the underlying tokens."
aliases: ["Vote Delegation","Voting Delegation"]
---

You delegate 40 votes to a researcher who already has 60. Under simple vote delegation they can cast 100 votes, while your 40 tokens remain in your account.

A token holder can delegate voting weight to a representative who follows proposals more closely. The delegate usually gains voting power under the governance contract, while ownership of the [governance tokens](../governance-token/en.md) can stay with the holder.

<VotingPower />

## Moving voting power without moving the token

In some token governance systems, the holder assigns voting weight to a delegate while keeping the tokens. The delegate uses that weight to vote under the system's rules. A snapshot can fix which delegation state counts for a particular proposal.

## Delegation in proof of stake

A staking network can use delegation to associate stake with a validator. Its rewards, custody, and penalties follow the chain's rules. Read whether delegation changes withdrawal authority and what happens when the chosen delegate stops participating.

## Giving someone your voting weight

Suppose an address holds 1,000 governance tokens and delegates its voting power to an active contributor. In a typical vote-delegation design, the delegate votes with that weight while the address still owns the tokens. A proposal may measure delegated power at a snapshot, so delegation after that point can count only for later votes.

## Changing representatives mid-vote

A holder delegates 300 votes to Lin before a proposal’s snapshot and switches to Kai afterward. A governor that reads historical checkpoints still gives Lin those 300 votes on this proposal. Kai receives them for a later snapshot if the delegation remains in effect. Inspect the snapshot time when reconciling vote totals.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
