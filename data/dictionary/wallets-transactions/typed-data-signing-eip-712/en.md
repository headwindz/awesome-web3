---
term: "Typed Data Signing (EIP-712)"
topic: "wallets-transactions"
definition: "EIP-712 gives Ethereum messages named, typed fields and a signing context so wallets can show what an application is asking you to authorize."
aliases: ["Typed Data","EIP-712"]
---

A wallet shows “spender,” “amount” and “deadline” as separate fields. Read them together as a sentence describing who may spend how much and by when the signature must be submitted in a permit.

A wallet can show a structured message with fields such as spender and amount. EIP-712 also separates signing contexts through its domain fields. A contract still needs application-level replay protection, such as the nonce and deadline used by a [token permit](../token-permit/en.md).

<PermitClock />

## Why structured fields help reviewers

An app can present a typed message with named fields such as spender, value, and deadline. The standard defines how to encode those fields and a signing domain for hashing. A wallet that decodes them can show more useful detail than an opaque string of bytes.

## What protects against reuse

A domain can identify the chain and verifying contract for a signature. The application still defines the rules for accepting that signature, including whether it consumes a nonce, stops accepting the message after a deadline, or restricts the action. Read both the domain and the message. Readable field names help explain the request, while contract checks enforce its limits.

## Reading a permission shown as structured fields

A wallet may render a spender address, amount and deadline instead of a string of opaque bytes. These are fields in the message. The signing domain can also identify a chain or verifying contract. The displayed details help the user evaluate what the signature will authorize.

## Reviewing a signed order

An order offers ten tokens in exchange for at least 25 units of another asset. Check both token contracts, the recipient and the expiry, then compare the domain’s chain ID and verifying contract with the expected marketplace. The application also needs a way to mark filled orders so a signature cannot settle the same order twice.

## Further reading

- [EIP-712 typed structured data signing](https://eips.ethereum.org/EIPS/eip-712)
- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
