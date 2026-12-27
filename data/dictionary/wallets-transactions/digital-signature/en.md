---
term: "Digital Signature"
topic: "wallets-transactions"
definition: "A digital signature lets others verify that a key authorized a particular message and that the signed content hasn’t changed."
aliases: ["Signature","Message Signing"]
---

A signed instruction says “pay Lin 5.” Replace 5 with 50 and the original signature fails verification against the edited message. The amount is part of what the signer approved.

A signer authorizes the message that was actually encoded. A wallet can verify a signature against a [public key](../public-key/en.md) without seeing the secret key. Reviewing message contents matters because a valid signature can still approve an unintended action.

<Verify />

## The signature is specific to data

A wallet signs a representation of a transaction or message. A verifier checks the signature against that data and a key associated with the signer. Altering a covered field, such as the destination, invalidates the check. Systems define exactly which fields are covered, so the meaning comes from the format being signed as well as the cryptography.

## Why an offchain message can have effects

A signed login challenge can prove account control to a website. A permit signature can authorize a token contract to update an allowance when someone later submits it. Both can be created without the signer sending a transaction. The intended verifier, expiration, and replay protection determine where the signature can be used.

## Approving a particular message

A wallet signs a payment transaction for 2 tokens to a specific recipient. If someone changes the destination or amount in the signed data, the original signature no longer verifies against the revised message. A signature is therefore tied to what was actually signed, including any permissions the data encodes.

## How it works

1. **Encode the message**: The wallet prepares the exact message or transaction bytes.
2. **Sign with the private key**: The signer produces a signature without exposing the key.
3. **Verify with the public key**: A verifier checks that the signature matches those bytes and that key.

## Signing a login challenge

A site sends the wallet a fresh challenge containing its domain, a unique nonce and an expiry time. The server checks the signature against the expected account and message, then consumes the nonce. A later submission of the same signature can still be mathematically valid while the login request is stale.

## Further reading

- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
- [ERC-4361 message verification](https://eips.ethereum.org/EIPS/eip-4361)
