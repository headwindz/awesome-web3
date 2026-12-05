---
title: Bridges and wrapped assets
objectives:
  - Explain lock-and-mint and burn-and-release
  - Distinguish native and represented assets
  - Identify bridge verification and custody risks
---

Assets do not physically travel between ledgers. Follow the coordinated records and the authority connecting them.

## Two chains maintain separate state

An address on chain A and an address on chain B do not share one balance table. Switching the wallet’s selected network only changes the view and request destination. A bridge coordinates changes across independent records. In a lock-and-mint design, assets are held on one side while a representation is issued on the other. Other designs use liquidity, message passing, or different custody arrangements.

## Trace conservation across the boundary

Suppose Alice locks 10 units on A and receives 10 represented units on B, ignoring fees. The original units remain in the lock contract. The B units are claims or representations tied to the bridge’s rules. On return, the representation can be burned and the original released after required verification. The two balances are linked by a mechanism, not merged into a single native asset.

## Verification is the central question

The destination must decide whether a source-side event truly happened and meets its conditions. It might rely on a validator set, committee signatures, light-client verification, proofs, or the settlement relationship of a rollup. Each design introduces assumptions about keys, software, data, finality, and censorship. A robust source chain does not automatically make the connecting bridge equally robust.

## A representation can fail independently

If locked assets are stolen, frozen, or inaccessible, represented units may continue to exist but lose redemption value. A copied ticker can hide that distinction. Contracts and token addresses differ by network and issuer. A fast bridge can use liquidity providers and introduce availability or pricing constraints rather than the same lock-and-mint mechanics shown here.

## Delay is part of the path

Source settlement, message relay, destination execution, challenge conditions, and liquidity can each add time. A partially completed transfer needs diagnosis by stage. Repeating an action without understanding which leg completed can create confusion or extra costs. Interpret the transaction on both networks and the bridge’s own evidence. This lesson uses fictional assets and makes no bridge recommendation.

```learn-demo
### Lock, attest, mint; then burn and release

Fictional lock-and-mint bridge, zero fees. Minting and release depend on the bridge’s actual verification rules.

- Alice on A
- Locked on A
- Representation on B
- Bridge evidence

### Before | Separate ledgers begin with one asset

Alice has 10 original units on A and none on B.

Separate states

- 10 original
- 0
- 0 represented
- No event

### Lock | Commit originals to the bridge

Alice’s spendable original balance falls. The destination has not yet minted.

Source action

- 0 original
- 10 locked
- 0 represented
- Lock awaits verification

### Mint | Verify and issue representation

The bridge accepts the source event and mints 10 on B. The original is still locked.

Linked claims

- 0 original
- 10 locked
- 10 represented
- Source accepted

### Return | Burn before releasing originals

A verified return burns represented units and releases the original. No duplicate spendable copy remains in this model.

Return complete

- 10 original
- 0 locked
- 0 represented
- Burn verified
```

```learn-quiz
### What happens when a wallet merely switches networks?

- Its view changes; assets are not automatically bridged.
- Every asset moves to the selected chain.
- The original network burns its funds.

Changing context is not a cross-chain state transition.

### What supports the representation in this example?

- Locked assets plus a functioning verification and release mechanism.
- The copied ticker alone.
- A similar wallet address.

Backing and the ability to redeem both matter.

### Does a secure source chain eliminate bridge risk?

- Yes, every bridge inherits identical security.
- No. The connecting verification and custody path adds assumptions.
- Only if it has many token holders.

Inspect the actual cross-chain trust boundary.
```

## Takeaway

A bridge coordinates separate records through a verification and custody design. The representation inherits that dependency.

## Apply it

A user has tokens on B but cannot redeem on A. Identify which records and bridge stages need inspection.
