---
title: Interoperability and security assumptions
objectives:
  - Trace a cross-chain message’s trust boundary
  - 'Distinguish validity, finality, availability, and liveness'
  - Analyze administrator and relayer roles
---

Cross-chain communication needs more than compatible address formats or a shared message standard.

## A message needs a meaning and a proof path

A source contract may emit an instruction that a destination contract later acts upon. The destination needs to know which source network, contract, event, and finalized state it is accepting. A message format makes communication consistent, but does not by itself prove that the source event occurred. Interoperability requires both agreed semantics and an adequate authentication path.

## Relaying differs from verifying

A relayer transports information. A verifier decides whether it satisfies the destination’s trust rules. One service can perform both, but the powers should still be separated analytically. An untrusted relayer may be unable to forge accepted messages while still delaying delivery. A committee-based verifier may have stronger authority if its signatures are treated as sufficient evidence.

## Several security properties can fail independently

Validity asks whether the accepted action follows the rules. Finality asks whether the source event is stable under the source’s assumptions. Availability asks whether required data can be obtained. Liveness asks whether the process can continue. A proof of a valid transition is not a universal answer to all four. Users may lose practical access without an invalid state ever being accepted.

## Composition inherits the weak path

An application can combine a strong base layer with a weak bridge, an upgradeable verifier, or a centralized emergency key. Its effective behavior depends on the composed path. Upgrade delays, independent verifiers, replay protection, and domain separation can reduce particular risks. They must be evaluated as deployed, including the possibility that emergency powers bypass ordinary constraints.

## Ask how a failure is contained

Can a bad message drain all escrow or only a bounded amount? Can one route be paused? Can users exit without cooperation? Who detects a fault and who can respond? Rate limits and circuit breakers may reduce damage but also add operators and availability tradeoffs. A useful evaluation describes attacker powers and loss boundaries rather than assigning one vague security score.

```learn-demo
### Delivery failure is not proof failure

A fictional messaging architecture. A relayer is assumed unable to forge the verifier’s required evidence.

- Source event
- Relayer
- Destination verifier
- Destination action

### Source | An event exists on the source

The destination has not yet received or accepted its evidence.

Source only

- Event recorded
- Not delivered
- Waiting
- No change

### Transport | Relay the evidence

Transport can be delayed without making the source event false.

Liveness failure

- Event recorded
- Delayed
- No evidence yet
- No change

### Verify | Check source and context

The destination verifies the designated source, event, and freshness or replay conditions.

Authentication

- Stable event
- Evidence delivered
- Checks pass
- Ready to execute

### Reject replay | The same message arrives twice

A consumed message identifier prevents executing the same accepted instruction again in this model.

Replay boundary

- Same event
- Delivered again
- Already consumed
- No duplicate action
```

```learn-quiz
### Does a standard message format prove the source event occurred?

- Yes, formatting is sufficient consensus.
- Only if both addresses start with 0x.
- No. Authentication and verification are separate requirements.

Meaning and evidence must both be defined.

### An untrusted relayer cannot forge proofs but stops delivering. What fails?

- Liveness or availability of delivery.
- Necessarily the validity of all past state.
- Every private key.

A transport outage is a distinct failure mode.

### Why inspect emergency administrator powers?

- They never affect security.
- They are defined only by the website’s color.
- They may bypass ordinary verification or change the trust path.

The deployed permission structure constrains the real system.
```

## Takeaway

Trace the complete message path and ask which actor can forge, delay, upgrade, replay, or stop each stage.

## Apply it

Compare two cross-chain apps with the same message format but different verifiers. Why can their risk differ substantially?
