---
term: "Program Derived Address (PDA)"
topic: "smart-contracts"
definition: "A Solana program derived address (PDA) comes from a program ID and seeds. The program can authorize actions for that address without a private key."
---

A Solana game needs one score account per player. Using the player’s address and a fixed label as inputs lets the game and its website independently locate the same account.

A program derives a PDA from seeds and its program ID, such as a user's address and an application-specific label. The resulting [address](../../wallets-transactions/address/en.md) has no corresponding private key, and the runtime lets the program authorize actions for it under defined rules.

<Pda />

## Deriving a deterministic address

A Solana program can use seeds and its program ID to derive an address that lies off the signing-key curve. The derivation can be repeated by anyone, allowing applications to locate state associated with a known user or purpose. A bump helps find a valid result for the derivation.

## How a program authorizes actions for it

A PDA has no corresponding private key. When the owning program invokes another program with the appropriate seeds, the runtime can recognize the PDA as a signer for that invocation. The external address and the program's authorization rules together determine what can happen to the associated accounts.

## Finding the same account from the same inputs

A Solana program can use a label and a user's public key as seeds for a profile address. A client that knows the seeds and program ID can derive the same PDA without a directory. The runtime allows the program to act for that PDA with the proper seeds during a program invocation.

## Finding a user’s profile account

A program uses a fixed profile label and a wallet public key as seeds. The client combines them with the program ID and derives the canonical bump to locate the same address. Derivation can succeed before the account exists. The app must still check whether anyone has initialized the profile data.

## Further reading

- [Solana PDA derivation](https://solana.com/developers/docs/core/pda/pda-derivation)
- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
