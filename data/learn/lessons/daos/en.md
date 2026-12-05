---
title: DAOs and voting power
objectives:
  - 'Interpret quorum, approval, delegation, and execution'
  - Distinguish headcount from voting weight
  - Identify powers outside the vote
---

A vote is one step in governance. Follow who can propose, pass, queue, execute, and override a decision.

## Governance controls a defined set of powers

A decentralized autonomous organization can coordinate members, resources, or protocol decisions through contracts and social processes. The word DAO does not specify one voting system or guarantee broad distribution. Start by identifying what the governance mechanism actually controls: a treasury, contract parameters, upgrades, membership, or only a nonbinding signal. Some important decisions may remain with a separate team or legal entity.

## Follow the whole decision path

A proposal needs an author and possibly an eligibility threshold. Voting may use a snapshot, token balances, delegated weight, or another membership rule. Quorum sets a participation condition, while an approval rule decides whether the votes support the proposal. Successful voting may queue execution behind a delay. A separate executor or multisignature group may still perform the final action.

## Participation and distribution are different

A hundred addresses do not necessarily represent a hundred independent people, and one voter may control most of the weight. Delegation lets holders assign voting influence without necessarily transferring token ownership. It can improve informed participation while concentrating operational influence. A governance analysis should inspect turnout, voting power distribution, delegation, and the rules for changing those rules.

## A successful vote may not be executable

A proposal can pass a poll but fail because the execution call is invalid, a balance is insufficient, or a required signer refuses. A timelock can give users notice but only helps if they have a working exit path. A veto, guardian, or emergency key may prevent harm and also create centralized authority. Examine the contract and operational process, not just a vote screenshot.

## Governance can itself be attacked

Acquired voting power, compromised delegates, low participation, misleading proposals, and rushed execution can redirect resources. Snapshot and proposal rules help define which power counts at which time, but are not universal protections. Economic alignment cannot be assumed just because a voter holds a token. Ask who benefits from a decision, who can block it, and which losses are bounded if it goes wrong.

```learn-demo
### Passing a vote is not the whole decision

Fictional DAO: 1,000 eligible weight, 200 turnout quorum, and strict yes majority. This is not a universal DAO rule.

- Yes weight
- No weight
- Quorum requirement
- Execution

### Propose | A treasury payment is proposed

No vote or transfer has occurred. The executor is a separate stage.

Proposal

- 0
- 0
- 200 turnout
- Not queued

### Vote | Count weight, not addresses

The control sets yes weight. No weight is fixed at 100. Both turnout and strict majority conditions are checked.

Voting

- 150
- 100
- 200 turnout
- Not queued

### Decide | Apply quorum and majority

A majority alone is insufficient if turnout misses quorum. A tie does not pass our strict-majority rule.

Rule evaluation

- 150
- 100
- 200 turnout
- Pass or fail by rules

### Execute | Execution still needs its conditions

A passing result is queued in this illustration. Actual transfer awaits a valid call and required delay.

Vote ≠ transfer

- 150
- 100
- 200 turnout
- Queued if passed
```

```learn-quiz
### A proposal wins 60 of 100 cast votes but quorum requires 200. Does it pass this rule?

- Yes, majority always overrides quorum.
- Yes, if the title says urgent.
- No. It fails the participation condition.

Quorum and approval are separate requirements.

### Does delegation necessarily transfer token ownership?

- Yes, in every governance system.
- Only when the delegate votes no.
- No. Voting influence can be delegated separately.

Inspect the actual delegation model.

### What can remain after a successful vote?

- Delay, validity checks, execution, or a separate signer’s action.
- Nothing; every poll transfers funds instantly.
- Only changing the website text.

A vote’s executable authority depends on the governance architecture.
```

## Takeaway

Read governance as a chain of powers and conditions, not simply the existence of a vote.

## Apply it

A DAO claims community control but a three-person key can upgrade immediately. Describe the two decision paths separately.
