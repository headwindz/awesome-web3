---
term: "Typed Data Signing (EIP-712)"
topic: "wallets-transactions"
definition: "An Ethereum standard for signing structured message fields within a defined application domain."
aliases: ["Typed Data","EIP-712"]
---

A signing domain can identify a chain and verifying contract, and typed fields help a wallet present details such as a spender and amount. Protocols that consume signatures can use nonces or deadlines to enforce replay and expiry rules. An ERC-2612 token permit is one example.

A wallet can show a structured message with fields such as spender and amount. EIP-712 also separates signing contexts through its domain fields. A contract still needs application-level replay protection, such as the nonce and deadline used by a [token permit](../token-permit/en.md).

## Why structured fields help reviewers

An app can present a typed message with named fields such as spender, value, and deadline. The standard defines how to encode those fields and a signing domain for hashing. A wallet that decodes them can show more useful detail than an opaque string of bytes.

## What protects against reuse

A domain can identify the chain and verifying contract for a signature. The application still defines the rules for accepting that signature, including whether it consumes a nonce, stops accepting the message after a deadline, or restricts the action. Read both the domain and the message. Readable field names help explain the request, while contract checks enforce its limits.

## Reading a permission shown as structured fields

A wallet may render a spender address, amount and deadline instead of a string of opaque bytes. These are fields in the message. The signing domain can also identify a chain or verifying contract. The displayed details help the user evaluate what the signature will authorize.

## Further reading

- [EIP-712 typed structured data signing](https://eips.ethereum.org/EIPS/eip-712)
- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
