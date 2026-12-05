---
title: How does a blockchain keep a shared record?
objectives:
  - 'Distinguish transactions, blocks, and state'
  - Explain replication versus agreement
  - Describe why old edits become detectable
---

Follow a change from a proposed transaction to independently checked history.

## A ledger is a history; state is its current result

A transaction describes a requested change. A block groups ordered transactions with other protocol information. State is the result of applying accepted changes: balances, contract storage, or unspent outputs, depending on the chain. A wallet usually displays a small view of that state. It does not need to show the entire history to display a balance. That convenience can depend on a remote node, so the displayed view and independent verification are also different choices.

## Every copy must apply the same rules

Suppose Alice begins with 10 fictional units and sends 3 to Bob. Nodes check authorization, available funds, and the relevant execution rules. If the transaction is accepted, their copies move to Alice 7 and Bob 3. Copying an invalid balance claim to many computers does not make it valid. Validation happens at each participating verifier.

## Blocks commit to previous history

A block refers to its predecessor through a cryptographic commitment. Editing old content changes the corresponding commitment, breaking the connection to later blocks unless those connections are also rebuilt. The protocol’s consensus rules make competing histories costly or constrained to replace. Hash links reveal inconsistency; the agreement mechanism determines which valid history participants follow.

## Agreement is a separate problem

Two valid-looking transactions may compete for the same funds. Nodes may hear about blocks in different orders. A consensus mechanism supplies a way to choose history under these conditions. Replication alone cannot answer which competing change happened first. Public networks also need resistance to someone cheaply pretending to be thousands of independent voters.

## Public evidence has boundaries

A ledger can prove that a particular accepted operation changed a particular record. It cannot by itself prove that an external product was delivered or that an issuer’s reserve report is honest. Different chains expose different data and have different finality assumptions. Always name the network and the type of record you are interpreting.

```learn-demo
### Apply a transfer, then attempt an edit

Hashes are shortened illustrative labels, not cryptographic outputs.

- Block 100
- Block 101
- Block 102
- Current state

### Before | Start from an agreed state

Alice has 10 units. The next block must build on the accepted predecessor.

Agreed

- h100
- Waiting
- Waiting
- Alice 10 · Bob 0

### Apply | Apply a valid transfer

Block 101 includes Alice sending 3. Its commitment incorporates its history.

Included

- h100
- Parent h100
- Waiting
- Alice 7 · Bob 3

### Extend | A later block commits to it

Block 102 links to 101. Later history depends on the earlier content.

Extended

- h100
- Parent h100
- Parent h101
- Alice 7 · Bob 3

### Tamper | An old edit breaks the link

Changing 101 changes its hash. Block 102’s old parent reference no longer matches. Rewriting history also faces consensus rules.

Mismatch

- h100
- Edited → h101*
- Parent mismatch
- Edit rejected here
```

```learn-quiz
### What is the balance after a valid 3-unit transfer from an initial 10?

- Alice 7; Bob gains 3.
- Alice 10; the transfer merely copies coins.
- Alice 3; Bob gains 10.

The same transfer updates related records under the chain’s rules.

### What do hash links supply?

- Proof that every external claim was true.
- A way to decrypt private keys.
- Evidence that committed history was changed.

Hash links expose edits, while consensus governs competing histories.

### Why is replication alone insufficient?

- More copies always produce more spendable funds.
- Copies can disagree about the order of competing valid requests.
- Every node must be owned by one company.

Validation and agreement solve different problems.
```

## Takeaway

Transactions request changes, blocks order them, nodes validate them, and consensus selects a history.

## Apply it

Explain why making 1,000 copies of a spreadsheet does not automatically resolve two conflicting edits.
