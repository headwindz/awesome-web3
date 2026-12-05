---
title: Evaluating a Web3 claim
objectives:
  - 'Map assets, authority, dependencies, and exit'
  - Distinguish evidence from marketing
  - Apply a structured case analysis
---

Use the whole course to turn a promotional statement into a set of verifiable mechanisms and missing evidence.

## Translate the promise into an observable operation

Consider a fictional app advertising “decentralized, stable, instant, 20% yield.” Each word hides a different question. Which operations are decentralized? What supports the stable asset? Which milestone is instant? Who funds the return? Replace adjectives with concrete records, powers, and timelines. One impressive chart cannot answer all of them.

## Follow the asset and the claim

Identify the network, native or token asset, contract, and representation. Does a deposit leave the user controlling assets, create a custodial claim, mint a vault receipt, or pledge collateral? A balance on a dashboard may represent several layers. Trace how the user gets the underlying asset back, which parties can delay that process, and what evidence records each stage.

## Map powers and dependencies

List signers, administrator keys, upgrade paths, oracles, bridges, sequencers, reserve custodians, and hosting services where relevant. Identify which can change rules, move assets, censor, or stop service. Inspect code and deployment evidence when available, while recognizing that source verification and audits are bounded forms of evidence. Look for the actual permissions that govern the live system.

## Stress the explanation

Ask what happens if rewards stop, collateral prices fall, a signer is lost, an oracle stalls, a bridge pauses, or many users withdraw at once. A mechanism that works only in normal conditions needs those limits made explicit. Separate a possible failure from evidence that it has already occurred. Good analysis states both what is known and what is still uncertain.

## Form a conclusion proportional to evidence

A useful conclusion can be “the reserve is visible, but liabilities and redemption rights remain unverified,” rather than either blind confidence or blanket dismissal. Compare the design with a simpler alternative and the user’s actual goal. Understanding mechanisms supports judgment; it does not predict prices or remove uncertainty. Keep the ability to explain the failure and exit path alongside the attractive use case.

```learn-demo
### Audit a fictional 20% promise

Fictional app. The exercise teaches evidence assessment and makes no recommendation about a real product.

- Advertised claim
- Observed mechanism
- Missing evidence
- Provisional conclusion

### Claim | Start with the marketing sentence

“Decentralized stable savings, instant access, 20% yield.” Each phrase needs separate support.

Claim only

- 20% stable savings
- Not inspected
- Payer + authority + exit
- No conclusion yet

### Trace | Follow the actual assets

The deposit receives a vault token backed by bridged assets. Returns include reward subsidies.

Mechanism found

- 20% headline
- Vault + bridge + rewards
- Backing and unwind
- Layered dependencies

### Inspect | Find who can change the rules

An administrator can upgrade immediately. The yield is variable and withdrawals depend on available liquidity.

Evidence changes wording

- Decentralized claim
- Immediate admin upgrade
- Limits + obligations
- Control is qualified

### Conclude | State what is known and unknown

The app may provide useful automation, but the headline does not establish stable value, independent control, or guaranteed access.

Proportional judgment

- Qualified promise
- Known dependencies
- Unverified claims remain
- Further evidence needed
```

```learn-quiz
### A reserve is visible but liabilities are unknown. What is a justified statement?

- Visible assets alone do not establish full solvency.
- The product is definitely solvent.
- The product definitely has no assets.

The conclusion should match the scope of evidence.

### An audit badge proves which claim?

- That no future exploit is possible.
- That withdrawal liquidity is unlimited.
- Only that a particular review may exist; its scope, version, and findings need inspection.

Security evidence has versions, scope, and limits.

### What is the best first response to “instant 20% stable yield”?

- Assume all four words describe one guarantee.
- Identify the settlement milestone, payer, backing, and exit conditions.
- Judge only by the app’s design.

Break the headline into independent mechanisms.
```

## Takeaway

Follow assets, authority, evidence, incentives, and exit. State uncertainty as precisely as the mechanism.

## Apply it

Write a one-page assessment of the fictional app: useful function, asset path, control map, return source, failure cases, and evidence still needed.
