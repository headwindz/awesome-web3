---
term: "Solana Program"
topic: "smart-contracts"
definition: "A Solana program executes instructions against accounts supplied by a transaction. Applications usually store changing data in separate accounts."
---

A game updates scores for two players with the same Solana program. Each instruction supplies a different score account, letting one set of rules operate on separate records.

A Solana program processes instructions using the accounts listed in the transaction. Account state normally lives outside the program's executable code, and a [PDA](../program-derived-address-pda/en.md) can give that program a predictable address to manage particular state.

<AccountConflict />

## Code and data travel through different accounts

A transaction instruction names the program, supplies input bytes, and lists accounts involved in the call. The program can check the signatures, ownership, and writable status of those accounts before applying changes. A single transaction can combine several instructions.

## Finding the authority behind a deployment

A program ID identifies the deployed code path. Some deployed programs have an upgrade authority, depending on how they were deployed and configured. Inspect which program ID an interface calls and whether updates are possible when evaluating its behavior.

## Reading a token instruction

An instruction to move tokens lists the relevant token accounts and authority, and invokes the token program to apply its rules. Another instruction in the same transaction can create an account needed for that transfer. Inspecting both instructions gives a fuller explanation than reading the top-level transaction label.

## Separating a program from the accounts it changes

A Solana program can implement a rule for updating user profiles, while separate accounts hold each profile's data. The transaction identifies which accounts the instruction uses. The runtime and program apply access and ownership rules before any permitted changes are recorded.

## Why a program needs explicit accounts

A scorekeeping program updates a player record. The transaction supplies the player’s account as writable and an authorized signer as a separate account. The program checks the signer against the record before changing the score. Marking an account writable alone does not establish that the caller may edit that player’s data.

## Further reading

- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
- [Solana instruction structure](https://solana.com/developers/docs/core/instructions/instruction-structure)
