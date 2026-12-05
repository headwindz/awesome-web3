---
title: Bitcoin and proof of work
objectives:
  - Explain mining without treating it as transaction decryption
  - Distinguish most work from most blocks
  - Describe confirmation and attack boundaries
---

Expensive proposal creation and cheap checking play different roles in Bitcoin’s history selection.

## Miners search; everyone can check

A miner builds a candidate block and repeatedly changes inputs while hashing its header, looking for a result that meets the target. There is no shortcut that reliably predicts a winning hash in this model. Finding one is costly in aggregate, while checking a proposed solution is comparatively cheap. Mining does not recover private keys or solve each transaction’s signature as a puzzle.

## Difficulty constrains proposal production

The target controls how unlikely an acceptable result is. Bitcoin adjusts difficulty according to protocol rules to respond to changes in aggregate mining activity over time. A miner’s share of computational power affects its chance of finding blocks. It does not permit violating the rules that independently validating nodes enforce, such as spending funds without valid authorization.

## Accumulated work selects a branch

When several valid branches compete, Bitcoin nodes follow the chain with the greatest accumulated proof of work under their rules. Counting blocks alone is an incomplete explanation when difficulty can differ. New work extending a branch makes replacing older history more demanding. Confirmation depth is therefore interpreted through the resources and assumptions behind the network.

## Attacks have specific powers

An actor controlling enough mining influence may censor or reorder transactions and attempt to replace its own recent payments. That does not automatically reveal other people’s keys or make honest nodes accept arbitrary inflation. Security analysis must specify the attacker’s resources, timing, target, and what recipients consider settled. “A majority attack can do anything” is an unhelpful exaggeration.

## Costs, incentives, and concentration

Mining consumes resources and creates incentives through block rewards and transaction fees. Hardware specialization, energy access, pool coordination, and operating costs shape participation. A mining pool is not necessarily identical to one owner of all its contributed machines, but pool influence can still matter. Evaluate both the protocol’s mechanics and the organizations through which resources are coordinated.

```learn-demo
### Compare branches by work, not appearance

Abstract work units only. This is not a mining benchmark, real difficulty, or a profitability simulation.

- Common parent
- Branch A
- Branch B
- Fork choice

### Parent | Begin from a common block

Both branches must follow the same validity rules.

Common history

- Valid parent
- 0 new work
- 0 new work
- Same starting point

### Search | Miners search independently

Work is spent searching for acceptable hashes. Invalid transactions still fail validation.

Search

- Valid parent
- Candidate search
- Candidate search
- Validate proposals

### Compare | Compare accumulated work

A has more drawn blocks, but B carries more illustrative accumulated work. The drawing’s length is not the rule.

Most work

- Valid parent
- 3 blocks · 6 work
- 2 blocks · 8 work
- B has more work

### Extend | Build on the selected valid branch

Later work increases the resource hurdle for replacing this history. It does not create absolute impossibility.

Extended evidence

- Valid parent
- Not selected
- Extended · 10 work
- Follow B
```

```learn-quiz
### What does mining search for?

- A user’s private key.
- The plaintext inside every signature.
- A block-header hash meeting the target.

Mining and signature verification are different mechanisms.

### Which branch does Bitcoin’s rule favor among valid alternatives?

- Always the one with most drawn blocks.
- The one with the most social-media votes.
- The one with greatest accumulated proof of work.

Work, including difficulty, is the relevant quantity.

### Does more mining influence allow spending another user’s coins without authorization?

- Yes, every key becomes visible.
- Not under the unchanged validity rules.
- Yes, once there are six confirmations.

History manipulation and forging authorization are different attack powers.
```

## Takeaway

Proof of work makes proposal influence resource-dependent; independent validity checking still constrains acceptable blocks.

## Apply it

Explain to a friend why “longest chain” is shorthand that needs qualification.
