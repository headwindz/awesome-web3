---
title: Oracles and outside information
objectives:
  - Explain why external data needs a defined path
  - Identify freshness and source dependencies
  - Separate agreement on data from real-world truth
---

A contract can apply a rule perfectly to a bad input. Follow the data before trusting the result.

## Deterministic execution needs shared inputs

If each verifier independently fetched a changing website during execution, they might obtain different answers. Contracts therefore use defined mechanisms to bring outside data into an agreed execution context. An oracle can report prices, events, randomness, or other information. The contract then applies its rules to the supplied values rather than directly observing the world.

## A data pipeline has several decisions

A price report can involve market selection, collection, filtering, aggregation, signing, delivery, and update conditions. Each step creates assumptions. A median of several independent sources can reduce one source’s influence, but several sources may share an upstream provider or market. “Many reporters” is not the same as many independent observations.

## Correct values can become stale

A price might have been reasonable when measured but dangerous when used later. Consumers need to consider timestamps, update thresholds, delays, and exceptional conditions. A lending contract using an old collateral price can misjudge risk. Freshness is part of input quality, not merely a user-interface detail. A valid signature authenticates a report without guaranteeing that it is current.

## Adversaries target the cheapest dependency

A thinly traded market can be manipulated. A reporter key can be compromised. Delivery can stop during congestion. A contract can read the wrong feed or use the wrong units. Security analysis should ask how much an attacker can gain from influencing the consumed value and what it costs to influence that particular data path. Consensus onchain does not repair every upstream problem.

## The consumer also needs failure rules

Applications can define bounds, freshness checks, pauses, or alternative paths when data is unavailable. Those controls have their own governance and availability tradeoffs. Refusing stale data may stop legitimate actions, while accepting it may create losses. Inspect both normal operation and the policy for missing, inconsistent, or extreme inputs. The oracle and the consuming contract form one dependency chain.

```learn-demo
### A correct rule can consume an old price

Invented prices and timestamps. Not an evaluation of any real oracle feed.

- Market observation
- Oracle report
- Contract check
- Application result

### Observe | Measure an outside price

A reporter observes a price at time T. The contract cannot directly inspect every market.

Outside observation

- $100 at T
- Not delivered
- Waiting
- No change

### Report | Publish a defined input

The report is accepted with its timestamp and units.

Input accepted

- $100 at T
- $100 · timestamp T
- Freshness passes
- Use $100

### Delay | The market moves before an update

The signed report can remain authentic while no longer representing the latest market conditions.

Stale ≠ forged

- $70 at T+delay
- $100 · old T
- Must recheck age
- Risk of stale input

### Guard | Apply the consumer’s freshness rule

This fictional consumer pauses the dependent action rather than silently treating the old report as current.

Explicit failure policy

- $70
- $100 · too old
- Freshness fails
- Action paused
```

```learn-quiz
### Does an authentic report guarantee current market truth?

- No. It can be stale or based on weak sources.
- Yes, a signature measures every market.
- Only if the contract is public.

Authenticity, freshness, and quality are separate.

### Why not fetch an arbitrary website inside consensus execution?

- Websites cannot contain numbers.
- Verifiers need agreed inputs rather than potentially different live responses.
- Every URL is already stored onchain.

External observations need a defined delivery and verification mechanism.

### What should a consumer do with missing data?

- Follow an explicit, inspected failure policy.
- Assume the last value is safe forever.
- Pretend the asset has no price risk.

Bounds, pauses, and fallback paths have tradeoffs that need evaluation.
```

## Takeaway

An oracle extends the trust boundary. Trace source, aggregation, freshness, delivery, and consumer checks.

## Apply it

A lending app reports normal operation during an oracle outage. Which evidence would you inspect before accepting that claim?
