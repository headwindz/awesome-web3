---
title: Ethereum and proof of stake
objectives:
  - Explain validators and committed stake
  - Distinguish offline penalties from slashable misconduct
  - Interpret stake weight and finality
---

Separate proposing a block, attesting to history, and finalizing checkpoints.

## Stake puts value under protocol rules

Ethereum validators commit ETH and participate through prescribed duties. The protocol selects block proposers and assigns attestation responsibilities. Stake constrains influence and can be affected by rewards and penalties. It is not a guarantee that every validator is personally identifiable, independently operated, or always honest. A provider may operate many validator instances for many depositors.

## Proposing differs from checking

A proposer assembles or obtains a block proposal. Other validators check relevant evidence and attest according to consensus rules. Execution clients also validate execution. Being selected to propose does not let a validator spend arbitrary balances or ignore contract rules. A valid block must satisfy both the execution and consensus requirements expected by independent nodes.

## Fork choice and finality work together

Ethereum uses attestations in fork choice and checkpoint voting for finality. Reaching finality requires the protocol’s supermajority voting conditions across checkpoints, not a casual poll of node count. Stake weight matters. Our classroom diagram isolates one vote threshold; actual finalization includes the sequence of justified and finalized checkpoints and other protocol conditions. Finality also differs from application correctness: a finalized transaction can faithfully execute a poorly designed contract.

## Different failures have different consequences

Missing duties can cause lost rewards or penalties. Certain conflicting or otherwise provably prohibited signatures are slashable. Do not label every outage as slashing. Severe inactivity can delay finality and trigger protocol mechanisms aimed at restoring it. The consequences depend on the behavior and how much of the network is affected.

## Staking services add another layer

Solo operation, hosted validators, staking pools, and liquid staking tokens distribute operational work, custody, and governance differently. A token representing a staking position can add contract and liquidity risks beyond the base protocol. Separate protocol rewards from provider terms, token prices, withdrawal mechanics, and the user’s ability to exit. A displayed yield is not a promise of risk-free income.

```learn-demo
### Watch stake-weighted checkpoint support

Simplified threshold illustration, not the complete Ethereum finality algorithm or real validator counts.

- Proposal
- Supporting stake
- Other stake
- Checkpoint status

### Propose | A selected validator proposes

Proposal creation is not the same as acceptance or finality.

Proposal

- Block candidate
- 0 of 100
- 100 of 100
- Not justified

### Check | Validators inspect and attest

In this example 60% supports the checkpoint. That is less than the required supermajority condition.

Below threshold

- Valid candidate
- 60 of 100
- 40 of 100
- Insufficient support

### Threshold | Reach the voting condition

70% support illustrates crossing a two-thirds threshold. This alone is not the whole finality process.

Stake weighted

- Valid candidate
- 70 of 100
- 30 of 100
- Threshold reached

### Finalize | Complete the checkpoint sequence

Later protocol conditions justify and finalize checkpoints. The transaction is not executed again.

Later milestone

- Accepted history
- Required votes
- Other conditions met
- Checkpoint finalized
```

```learn-quiz
### Are all missed validator duties slashable?

- Yes, every missed message is double signing.
- No. Offline penalties and slashable misconduct differ.
- No penalties ever apply.

Identify the actual prohibited behavior or missed duty.

### Does 70% of node names necessarily mean 70% of stake?

- No. Node count and stake weight are different.
- Yes, every name has equal weight.
- Only if a wallet is connected.

The mechanism weights committed stake, not arbitrary identities.

### A liquid staking token adds what kind of considerations?

- Contract, provider, liquidity, and exit dependencies.
- A guarantee of a fixed exchange price.
- Removal of all protocol risk.

The product layer adds assumptions to the base staking mechanism.
```

## Takeaway

Proof of stake coordinates stake-weighted duties and penalties. Proposal, attestation, and finality remain distinct.

## Apply it

A staking provider reports an outage. What would you ask before concluding that users were slashed?
