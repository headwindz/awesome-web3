---
title: 'Public data, privacy, and MEV'
objectives:
  - Distinguish pseudonymity from anonymity
  - Explain how ordering changes outcomes
  - 'Separate arbitrage, liquidation, and sandwiching'
---

Public execution creates both verifiability and an information market around transaction order.

## An address is a persistent public handle

Many public-chain actions can be connected through addresses, funding patterns, contract interactions, and timing. A name may be absent while the behavior remains linkable. Linking one address to a person can expose more history than expected. Network providers and websites can also observe metadata outside the chain. Public verification does not imply that ordinary users enjoy anonymity.

## Pending intent can have economic value

Some transaction paths expose a request before inclusion. Observers can infer an upcoming trade or liquidation and compete over transaction placement. Producers or specialized builders can include, exclude, and reorder operations within protocol constraints. Maximal extractable value describes value obtainable from these ordering choices beyond ordinary rewards and fees, not one single kind of attack.

## A sandwich changes the user’s execution context

In a simplified example, an attacker buys before a visible user buy, moving the pool price. The user executes at the changed price within their permitted tolerance. The attacker then sells after the user. This is different from ordinary arbitrage that brings separate prices closer together, or a liquidation that enforces a lending rule, although all can involve ordering competition.

## Execution controls reduce particular exposures

Minimum-output conditions constrain a trade’s worst accepted result but can cause reverts rather than good execution. Private submission can reduce public visibility while adding trust and delivery dependencies. Batch auctions and other market designs can change ordering incentives. No single toggle makes all metadata private, all ordering fair, or every price impact disappear. Evaluate what each mechanism specifically protects.

## Privacy requires a threat model

Ask who observes what: the website, RPC service, counterparty, public chain, sequencer, or proof system. A validity proof does not automatically hide transaction data. Address separation can help some organization tasks without guaranteeing unlinkability. Treat claims of perfect privacy or zero MEV with care, and ask what information remains visible and which parties still control ordering.

```learn-demo
### The same user order in a different sequence

Conceptual sandwich sequence without prices or profitability claims. This is not a trading strategy.

- First operation
- Second operation
- Third operation
- User consequence

### Intent | A user submits a buy

The request’s minimum output constrains acceptable execution, but the quote can still change before inclusion.

Visible intent

- User buy pending
- No execution yet
- No execution yet
- Quote is provisional

### Insert | An attacker buys first

The inserted buy changes pool reserves before the user’s turn.

Ordering power

- Attacker buys
- User buy waiting
- Attacker sell planned
- Changed starting price

### Execute | The user buys next

The user receives the result at this position, or reverts if the minimum condition fails.

Context changed

- Attacker buy
- User buy
- Attacker sell pending
- Worse fill or revert

### Unwind | The attacker sells afterward

The sequence illustrates extraction around a user trade. Actual outcome depends on prices, fees, competition, and execution.

Sequence complete

- Attacker buy
- User buy
- Attacker sell
- Ordering affects outcome
```

```learn-quiz
### Does an unnamed public address guarantee anonymity?

- No. Behavior and metadata can link it to other activity.
- Yes, all transaction history is hidden.
- Only if it holds no NFTs.

Pseudonymous identifiers can remain highly linkable.

### What is distinctive about a sandwich?

- Trades are placed before and after a target to change and exploit its execution context.
- Any transfer between two friends.
- Every valid liquidation.

Ordering-related activities have different mechanisms and effects.

### Does a minimum-output rule guarantee a fair price?

- No. It bounds accepted output or causes a revert under its conditions.
- Yes, it removes all price impact.
- Yes, it prevents every observer from seeing the trade.

Execution bounds and market fairness are separate.
```

## Takeaway

Visibility and ordering are economic powers. Define the observer, the data, and the execution guarantee precisely.

## Apply it

A service says “private transactions.” Ask what is hidden from public observers, what the service itself sees, and what it can delay or reorder.
