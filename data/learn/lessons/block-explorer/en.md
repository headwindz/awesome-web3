---
title: Reading a block explorer
objectives:
  - Identify the network and transaction
  - 'Read receipt status, logs, and token movements'
  - Separate public data from attribution and safety claims
---

Treat the explorer as a structured evidence viewer, and learn which questions its fields can and cannot answer.

## Establish the scope before reading the numbers

Start with the network, transaction hash, and record type. The same address format can appear on different EVM networks with different state. A transaction hash identifies a specific encoded request, while an address identifies an account or contract context. A screenshot that omits the chain can be misleading even when all the visible numbers are accurate.

## Read the transaction and its receipt together

The sender, destination, native value, input data, nonce, and fee fields describe a request. The receipt reports execution status, block context, gas usage, and emitted logs. A successful receipt means execution did not revert; it does not promise that a token is valuable or that the user received a fair price. A contract destination may call other contracts during execution.

## Token movement needs contract context

A zero-ETH transaction can move tokens through a contract call. Token transfer views are often reconstructed from contract events and indexed data. Identify the token contract, decimals, amounts, and counterparties. A ticker symbol and logo can be copied. Logs are useful evidence, but a malicious contract can emit misleading events or implement nonstandard behavior. Verify the actual asset and relevant state.

## Labels are interpretations

Explorer labels, verified-source indicators, and decoded method names improve readability. They are maintained by tools and data providers, not guaranteed by the base protocol. Published source matching deployed bytecode helps inspection; it is not proof of safe logic, harmless administrator powers, or honest offchain promises. A transaction to a labeled address still needs its effect examined.

## Build a repeatable reading sequence

Ask: which network, which request, which block, success or revert, what assets changed, what did it cost, and what settlement evidence exists? Use a second independent data path when the evidence matters. Do not infer a person’s identity solely from an address. A public record can demonstrate a transfer without proving why it happened or who ultimately controls the parties.

```learn-demo
### Inspect a fictional transaction receipt

A fabricated receipt for interpretation practice, not a link to a real transaction.

- Network / hash
- Execution status
- Asset effect
- Cost / evidence

### Scope | Name the record

The hash belongs to a specific fictional network. Address format alone is not enough.

Scope first

- Example chain · 0xabc
- Not inspected
- Unknown
- Unknown

### Receipt | Check execution status

The receipt says success at block 120. This establishes execution outcome in that block.

Receipt

- Example chain · 0xabc
- Success · block 120
- Not inspected
- 21,000 gas

### Effect | Follow the asset

The native value is zero, but a fictional token contract records a 10-unit transfer. Read the contract identity as well as the ticker.

Asset context

- Example chain · 0xabc
- Success
- Token T: Alice → Bob 10
- Token contract 0xT

### Limits | Separate evidence from claims

Success is not proof of fairness, value, identity, or base-layer finality in every context.

Interpret carefully

- Known network
- Known result
- Known token change
- More questions remain
```

```learn-quiz
### A transaction sends zero ETH. Could tokens move?

- Yes, through a contract interaction.
- No, there can be no state change.
- Only if the explorer is wrong.

Native value does not describe every contract effect.

### What does verified source code establish?

- A useful match for inspecting the deployed code, not a safety guarantee.
- That the application has no administrator.
- That returns are guaranteed.

Code visibility and code safety are separate.

### Why check the network first?

- Matching address formats can refer to different network states.
- All EVM networks share one balance table.
- A logo determines settlement.

State belongs to a network, and tokens also need contract context.
```

## Takeaway

Read scope, request, receipt, effects, fees, and settlement separately. Explorer decoration is not protocol truth.

## Apply it

Someone shares a success screenshot as proof of a profitable trade. List three additional facts you would need.
