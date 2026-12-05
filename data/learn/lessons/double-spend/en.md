---
title: Double spending and consensus
objectives:
  - Explain a conflicting spend
  - Separate validation from fork choice
  - Recognize the Sybil problem
---

Two individually plausible requests can conflict. A network needs rules for validity and for choosing history.

## Digital copying is easy; exclusive spending is harder

Alice has one spendable unit and signs two requests: pay Bob and pay Carol. Either request may be valid against the initial state. They cannot both spend the same unit in one accepted history. A signature demonstrates authorization, not a unique global ordering. The network needs a way to decide which accepted action consumes the available funds first.

## Nodes validate; consensus orders

A verifier checks whether a proposed block follows execution rules. A fork-choice rule helps select between competing valid histories. Agreement does not permit creating an invalid balance merely because many actors want it. In our account example, once Bob’s payment consumes the next nonce and balance, Carol’s conflicting request cannot execute as if Alice still had the original funds.

## Messages do not arrive everywhere at once

Bob’s local node may hear one proposal first while Carol’s hears another. Temporary disagreement can happen without fraud. Consensus must operate despite latency and some faulty or hostile participants. The mechanism defines assumptions about participation, communication, and adversarial resources. Different mechanisms make different tradeoffs about progress, finality, and behavior during disruption.

## One identity is not automatically one vote

In a permissionless network, creating many names is cheap. Counting names would let one actor fabricate a majority, a Sybil attack. Proof of work weights an expensive computational resource. Proof of stake weights protocol-committed stake under defined rules. Both are ways to constrain influence, not proof that every participant is independent or that concentration cannot emerge.

## Agreement has an economic and social context

A protocol can specify what its nodes accept, but people decide which software and assets to use. Attacks, major bugs, and disputed upgrades can require coordination beyond routine fork choice. This does not make ordinary validation meaningless. It explains why security includes technical rules, resource assumptions, incentives, and the community’s response to exceptional failures.

```learn-demo
### One unit, two conflicting spends

A simple account example; Bitcoin uses unspent outputs rather than this account table.

- Initial state
- Bob proposal
- Carol proposal
- Accepted outcome

### Conflict | Alice authorizes two alternatives

Each request refers to the same initial spending opportunity.

Conflict

- Alice 1
- Pay Bob 1
- Pay Carol 1
- Undecided

### Different views | Nodes hear different proposals

Network latency can create different local views without making either spend settled.

Local views

- Alice 1
- Seen by node A
- Seen by node B
- Not agreed

### Choose | Apply the agreement rules

The chosen valid history includes Bob’s payment first. That changes the state against which later requests are checked.

One history

- Alice 0
- Included
- Conflicts now
- Bob 1

### Reject | Do not spend the unit twice

Carol’s conflicting request cannot reuse the consumed funds and sequence position in this history.

No duplicate spend

- Alice 0
- Bob has 1
- Rejected conflict
- Total remains 1
```

```learn-quiz
### Why is a signature insufficient to prevent double spending?

- The signer can authorize conflicting alternatives.
- Signatures are always publicly forgeable.
- A signature decides global time.

Authorization does not establish a unique order.

### What is the Sybil problem?

- A fee is paid in the wrong unit.
- One actor can cheaply create many apparent identities.
- A token has too many decimals.

Influence needs a resource or membership constraint beyond names.

### Can a vote make an invalid block valid under unchanged rules?

- Yes, if enough websites display it.
- No. Verifiers still apply validity rules.
- Yes, if the sender uses a hardware wallet.

Fork choice selects among acceptable histories; it does not replace execution validity.
```

## Takeaway

Preventing conflicting spends requires validity rules plus an agreement mechanism with explicit assumptions.

## Apply it

Two shops see conflicting pending payments from one account. Explain why neither observation alone establishes exclusive settlement.
