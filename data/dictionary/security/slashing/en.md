---
term: "Slashing"
topic: "security"
definition: "Slashing takes away some of a validator’s stake for specific, provable violations of consensus rules, such as signing conflicting votes."
---

A validator misses a vote during a power cut. Another signs conflicting votes. Ethereum treats these differently because the second leaves signed evidence of a specific rule violation.

A slashing rule can penalize specified behavior such as conflicting votes. The protocol may handle ordinary downtime through smaller penalties or missed rewards. A delegator's exposure depends on the network's [staking](../../blockchain-basics/staking/en.md) rules.

<Votes />

## When a penalty requires evidence

A proof-of-stake protocol can specify particular conflicting messages as slashable offenses. If valid signed evidence is included, the protocol applies the penalty defined by its rules. Ordinary downtime may reduce rewards or cause separate penalties, depending on the chain.

## How stake exposure reaches delegators

An operator can be responsible for signing while other participants provide part of the stake. A delegation or pool arrangement determines who bears the loss. Check the chain's slashing conditions and the service's allocation of penalties when interpreting a staking product.

## Why signed messages are central

The protocol can apply an objective rule when it receives two signed messages that meet the definition of a conflict. This differs from judging whether an operator intended to break a rule. For operators and delegators, the published condition and the account or keys subject to it are what determine exposure.

## What a validator can lose

A proof-of-stake protocol can penalize a validator that signs incompatible messages for the same duty if both messages serve as evidence under its rules. The punishment may reduce stake or force the validator out. A missed duty often follows a different penalty schedule.

## Why a shared failure can cost more

Ethereum’s correlation penalty depends on how much stake is slashed around the same time. A single configuration copied across many validators can therefore magnify losses if it causes conflicting signatures. Operators reviewing a provider should ask which signing systems and failover procedures the validators share.

## Further reading

- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
