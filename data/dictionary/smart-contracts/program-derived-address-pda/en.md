---
term: "Program Derived Address (PDA)"
topic: "smart-contracts"
definition: "A Solana address derived deterministically from a program ID and chosen seed values."
---

A program can derive the same address for a user's position each time using the user's address as a seed. A PDA has no private key. Solana lets the deriving program authorize actions for it during calls to other programs.

A program derives a PDA from seeds and its program ID, such as a user's address and an application-specific label. The resulting [address](../../wallets-transactions/address/en.md) has no corresponding private key, and the runtime lets the program authorize actions for it under defined rules.

## Deriving a deterministic address

A Solana program can use seeds and its program ID to derive an address that lies off the signing-key curve. The derivation can be repeated by anyone, allowing applications to locate state associated with a known user or purpose. A bump helps find a valid result for the derivation.

## How a program authorizes actions for it

A PDA has no corresponding private key. When the owning program invokes another program with the appropriate seeds, the runtime can recognize the PDA as a signer for that invocation. The external address and the program's authorization rules together determine what can happen to the associated accounts.

## Finding the same account from the same inputs

A Solana program can use a label and a user's public key as seeds for a profile address. A client that knows the seeds and program ID can derive the same PDA without a directory. The runtime allows the program to act for that PDA with the proper seeds during a program invocation.

## Further reading

- [Solana PDA derivation](https://solana.com/developers/docs/core/pda/pda-derivation)
- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
