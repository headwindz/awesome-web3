---
title: 'Forks, validators, and network governance'
objectives:
  - Separate chain reorganization from rule change
  - Describe soft and hard fork compatibility
  - Identify protocol governance beyond token voting
---

Temporary competing blocks and a disagreement about rules are different kinds of fork.

## A routine fork can share one rule set

Network latency can produce competing valid blocks built on the same parent. Nodes use fork-choice rules to converge, and a short branch may be displaced. This kind of fork does not necessarily mean developers changed the software or a community split. It is a normal possibility that applications account for when interpreting recent inclusion.

## Rule changes alter what counts as valid

A software upgrade can change validation or execution rules. A hard fork introduces changes that old software may reject. A soft fork is commonly described as tightening accepted rules so upgraded blocks can remain acceptable to old nodes, though practical activation and enforcement still need careful analysis. Compatibility describes rule relationships, not whether an upgrade is popular or safe.

## Developers propose; users choose software

Researchers, client developers, operators, validators or miners, applications, infrastructure providers, and users can influence an ecosystem’s direction. No single role is automatically the entire governance system. Writing code is not identical to forcing everyone to adopt it. Network effects and coordination costs also affect whether a technically possible alternative is a practical exit.

## Protocol governance differs from a DAO vote

Ethereum protocol changes are coordinated through an offchain process of proposals, discussion, implementation, testing, and adoption. Holding ETH does not give a simple direct onchain vote that automatically upgrades Ethereum. A particular application DAO may use token voting to control a treasury or administrator. Always identify which system and which executable powers a governance process covers.

## Persistent splits create separate histories

If groups continue following incompatible rules, two networks can persist from shared prior history. Users must distinguish network identity, replay protection, supporting infrastructure, and asset recognition. A shared address or pre-split record does not make later states identical. The economic and social meaning of a fork depends on adoption as well as the technical ability to run another client.

```learn-demo
### Same rules, then different rules

A fictional rule change illustrates compatibility and adoption, not an actual upgrade proposal.

- Shared history
- Group A
- Group B
- Reason for difference

### Latency | Competing blocks share rules

Two valid blocks arrive in different orders. Fork choice can resolve this without a rule change.

Routine branch

- Same parent
- Valid block X
- Valid block Y
- Message timing

### Converge | Nodes choose a history

Participants using the same rules converge on the selected branch.

Converged

- Same rules
- Follow X
- Follow X
- Fork choice

### Change rule | A proposal changes validity

An incompatible rule lets a new operation execute. Old software rejects it.

Upgrade boundary

- Shared past
- New rules accept
- Old rules reject
- Rule disagreement

### Split | Both groups keep operating

If neither adopts the other’s rules, separate network states can persist.

Persistent split

- Shared past
- State A
- State B
- Independent futures
```

```learn-quiz
### Does every fork imply a software upgrade?

- Yes, latency cannot cause branches.
- No. Competing blocks can occur under the same rules.
- Only if token prices change.

Separate temporary branch choice from rule disagreement.

### Who automatically upgrades Ethereum by a simple ETH-holder vote?

- Every exchange account holder.
- The owner of the largest wallet app.
- No such simple direct onchain mechanism governs all protocol upgrades.

Protocol coordination and application DAO voting differ.

### After a persistent split, are later balances necessarily identical?

- Yes, addresses force shared state.
- Yes, until a user disconnects.
- No. Each network evolves independently.

Shared ancestry is not permanent shared state.
```

## Takeaway

Ask whether participants disagree about recent history, validity rules, or governance authority. Those are different problems.

## Apply it

A headline says “the network forked.” Write three questions that would clarify what actually happened.
