---
title: Why does Web3 exist?
objectives:
  - Separate a service from its underlying record
  - Explain the tradeoff of a shared ledger
  - Recognize when a normal database is enough
---

Start with a coordination problem: who gets to maintain the record, and who can check it?

## A familiar starting point

Imagine a game where a company records who owns each collectible. It can process changes quickly, reverse mistakes, and decide which apps may use that record. Players trust the operator to preserve access and apply the rules. This is often a useful design. The problem starts when participants need to coordinate across organizations without giving one of them exclusive control.

## What changes with a shared record

A public blockchain lets independent participants check the same state transitions under common rules. A user can authorize an action with a key, and multiple interfaces can read the resulting record. In our fictional ticket example, two apps can show the same owner. Changing the app does not itself transfer the ticket. A contract, issuer, or real venue can still impose additional conditions.

## Separate three layers

The interface helps someone make a request. The protocol defines which requests and histories are acceptable. The wider organization supplies hosting, support, legal rights, physical delivery, and maintenance. Calling the interface decentralized tells you little about who can upgrade the contract or whether a ticket will be accepted at a door. Follow the actual powers at each layer.

## The cost of independent checking

Replicating and validating work across a network adds cost and delay. Public records create privacy challenges. Self-custody shifts recovery responsibilities to users. Rules can be difficult to change, including when a mistake affects many people. A blockchain is therefore a choice about coordination and control, not an automatic improvement to every application.

## Choose the simplest sufficient design

A family shopping list with one trusted editor probably needs an ordinary shared document. A market where unrelated participants want independently verifiable settlement may benefit from shared infrastructure. Ask what would break if a single operator changed the record, denied access, or disappeared. Then ask whether a blockchain actually removes that dependency or merely relocates it.

```learn-demo
### One ticket, two interfaces

Fictional ticket. An onchain token is not a guarantee of admission or legal ownership.

- Ticket #42
- App A
- App B
- Record operator

### Start | A company owns the database

Both apps initially rely on the company’s database. The user sees a ticket, but cannot independently change the operator’s rules.

Single operator

- Alice
- Reads Alice
- Reads Alice
- Company database

### Authorize | Alice requests a transfer

Alice authorizes a transfer to Bob. A request is not yet a changed record.

Pending request

- Alice
- Transfer requested
- Reads Alice
- Shared contract

### Record | The shared rule records Bob

The network accepts the authorized transition. The ticket record now names Bob.

Recorded

- Bob
- Can refresh
- Can refresh
- Shared contract

### Switch app | A second interface reads the same state

App B reads Bob from the same contract. App portability does not remove the venue’s power over admission.

Same underlying record

- Bob
- Reads Bob
- Reads Bob
- Venue still matters
```

```learn-quiz
### App A disappears. What determines whether App B can still show the ticket?

- Whether the shared record and a usable reading path remain available.
- Whether App A’s logo remains online.
- Whether Alice installs any app with the word Web3.

Interface availability and record availability are separate dependencies.

### Which case most clearly justifies examining a shared ledger?

- A single trusted editor needs a private shopping list.
- A page needs a faster button animation.
- Independent organizations need to verify a common settlement record.

Start with the trust and coordination problem, then compare simpler designs.

### A token represents a concert ticket. What still needs checking?

- Nothing, because all real-world rights are automatic.
- The venue’s admission terms and who can change the ticket rules.
- Only the token’s image color.

The token record and the real-world promise are different layers.
```

## Takeaway

Web3 changes who can verify and control parts of a system. It does not remove every intermediary or every form of trust.

## Apply it

Pick a familiar app. Identify its interface, authoritative database, and operator powers. Which of those would actually change if it used a blockchain?
