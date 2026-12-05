---
title: How do hashes and signatures help?
objectives:
  - Distinguish hashing from encryption
  - Explain what a signature binds to
  - Identify replay protection and its limits
---

Two cryptographic tools answer different questions: did the content change, and was this exact request authorized?

## A fingerprint for exact bytes

A cryptographic hash maps input bytes to a fixed-size digest. The same bytes produce the same digest under the same hash function. A tiny change usually produces a very different result. A hash is useful for checking content and linking records. It is not encryption: there is no decryption key that turns a digest back into the original message.

## The input boundary matters

“Send Bob 1” and “send Bob 1” have different bytes. So can messages that look identical but use different character encodings. Systems define precise serialization rules before hashing. In the demonstration, SHA-256 fingerprints the exact text you type. Ethereum uses other hashing conventions in many protocol contexts; this input lab illustrates the principle, not an Ethereum transaction encoder.

## A signature binds authority to a message

A signer uses private signing material to create a signature over a particular message or digest. A verifier checks it with the corresponding public information. Changing the recipient, amount, or other signed field invalidates that signature for the modified request. The private key is not sent along with the signature. A signature is therefore authorization evidence, not a movement of funds by itself.

## Valid does not mean wise

A correctly verified signature can authorize something harmful. It does not prove that the signer understood the request, that the website was honest, or that a promised offchain service will happen. Some signatures authenticate a login; others can authorize later spending. Read the domain, action, recipient, network, limit, and expiry rather than relying on a familiar wallet logo.

## Prevent the same authorization being reused

Protocols add context and freshness rules. An account nonce can distinguish successive transactions. A signed permit can include a nonce and deadline. Chain and application domains can limit where a message applies. These defenses depend on correct verification. An ordinary signed sentence without contextual rules is not automatically safe against replay in another setting.

```learn-demo
### Fingerprint a message, then bind a signature

The text lab computes real SHA-256 locally. Signing in the staged example is conceptual; no keys or real signatures are created.

- Exact message
- Digest
- Signature check
- Replay context

### Fingerprint | Hash the exact text

Edit the text field. The digest changes with its exact bytes.

Fingerprint

- Send Bob 1
- SHA-256
- Not signed
- Not yet defined

### Authorize | Authorize one specific request

A conceptual signature binds the request and its defined context. The secret stays with the signer.

Authorized

- Send Bob 1
- Message digest
- Valid for original
- Nonce 7 · chain A

### Modify | Change a signed field

Replacing Bob with Eve creates a different message. The original signature does not authorize that new request.

Mismatch

- Send Eve 1
- Different digest
- Original does not match
- Nonce 7 · chain A

### Replay | Check freshness as well as validity

A previously used nonce cannot authorize a second accepted transaction under this model. Signature mathematics alone is not enough.

Replay rejected

- Original request
- Original digest
- Signature can verify
- Nonce already used
```

```learn-quiz
### Can a hash normally be decrypted to recover its input?

- No. Hashing is not reversible encryption.
- Yes, using the public key.
- Yes, by removing the first character.

A digest is a content fingerprint, not an encrypted message.

### A signature verifies. What follows?

- The website must be honest.
- It matches the defined signed message and signing authority.
- The transaction is already finalized.

Validity is not a judgment of intent or a settlement milestone.

### Why include a nonce in authorization rules?

- To make the private key public.
- To guarantee a profitable outcome.
- To distinguish uses and reject reuse where the protocol requires it.

Replay protection is part of message context and verification.
```

## Takeaway

Hashes identify content. Signatures bind authority to exact content. Context determines what that authorization can do.

## Apply it

Compare a login signature and a spending permit. Which fields would you need to understand before approving each?
