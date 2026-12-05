---
term: "Quorum"
topic: "governance"
definition: "The minimum voting participation a governance proposal needs to meet under its rules."
---

A DAO can measure quorum against voting supply at a proposal snapshot. The rules decide which vote types count toward participation. Meeting quorum and receiving enough support for the proposal are separate requirements in many systems.

A proposal could receive nine yes votes and one no vote but still fail if the rules require more participation. Check how [delegated](../delegation/en.md) votes and abstentions count, because quorum and the approval threshold are distinct conditions.

## Participation before approval

A proposal can require a minimum amount of eligible voting power to participate. If participation is too low, even a unanimous vote among those who showed up can fail. Once quorum is reached, a separate approval rule may still determine the outcome.

## Which votes count

A protocol may count abstentions toward quorum or define the threshold using a snapshot of supply or voting power. Those choices change the result of a close vote. Inspect the proposal's actual tally and the rules that interpret it.

## An example with abstentions

Suppose a proposal requires 100 units of participation. It receives 80 in favor, five against, and 20 abstaining. If abstentions count, it reaches quorum with 105. Otherwise, only 85 units count. The proposal must still meet its separate approval rule, whichever quorum calculation applies.

## Why a landslide can still fail

Suppose a proposal needs participation from 100 votes. If 70 vote yes and 10 vote no, a clear majority supports it, but the 80 participating votes fall short of that example's quorum. Some systems count only certain vote types, so read the proposal rules before adding totals.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
