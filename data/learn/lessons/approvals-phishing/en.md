---
title: 'Signatures, approvals, and phishing'
objectives:
  - 'Separate connecting, login, approval, and permit'
  - Explain why disconnecting does not revoke an allowance
  - Recognize impersonation and misleading authorization
---

Read the power being requested, even when the screen says “verify” or “free.”

## Connection reveals a view; authorization grants a power

Connecting commonly shares a selected public account with a site. A login signature can prove control of that account under a particular domain and message. A token approval changes a spender’s allowance in a contract. A permit can authorize an allowance through a signed message submitted later. These requests should not be grouped together just because a wallet displays all of them.

## An allowance survives the interface

In a simple token example, Alice authorizes spender S to use up to 100 units. The token contract stores that limit. Closing the tab or disconnecting the site does not erase it. When S later transfers 10 using that allowance, balances change under the token’s rules. Revoking or reducing the allowance is a distinct accepted action and does not undo an already completed transfer.

## Gas-free can still carry consequences

A permit signature may be collected without Alice paying a fee at that moment. Someone else can submit it before its deadline, subject to the contract’s domain and nonce checks. The authorization may therefore become usable later. A signed message should be judged by what a verifier can do with it, not by whether the signature itself has a visible gas charge.

## Phishing borrows familiar language

A fake support agent may ask for recovery material to “restore” an account. A copied site may disguise an approval as a reward claim. A malicious request can have a valid signature once the user approves it. Verify the destination and requested fields through an independent path. A legitimate need to display a public balance does not require a recovery phrase.

## Use a permission-sized mental model

Before authorizing, identify the network, verifying contract, action, spender or recipient, amount, duration, and nonce context when shown. If the interface cannot explain the effect, a familiar brand is insufficient evidence. Separate account compromise from one spender authorization: changing an allowance does not fix exposed signing material, and changing a local password does not erase copied keys.

```learn-demo
### A permit is a document with future power

Simplified ERC-2612-style sequence. Real tokens and signature systems may implement different rules.

- Alice balance
- Signed permit
- Recorded allowance
- Spender action

### Connect | Show an address

The site can read the public account. No token allowance exists yet.

Connected only

- 100 tokens
- None
- 0 tokens
- Cannot spend

### Sign | Sign a specific permit

Alice signs 100 for spender S. The signature exists offchain; the allowance is still zero.

Signed ≠ recorded

- 100 tokens
- 100 for S
- 0 tokens
- Needs submission

### Submit | Record the authorization

A valid permit is submitted. It records an allowance without itself transferring the tokens.

Allowance recorded

- 100 tokens
- Nonce consumed
- 100 tokens
- May spend up to 100

### Spend | Use part of the allowance

S transfers 10. In this simple example, Alice’s balance and remaining allowance both fall to 90.

Transfer recorded

- 90 tokens
- Already used
- 90 tokens
- 10 transferred
```

```learn-quiz
### A site is disconnected. What happens to its existing onchain allowance?

- It is always set to zero.
- It remains until changed or consumed under contract rules.
- The tokens return to the issuer.

Connection state and contract state are separate.

### An offchain permit is signed but not submitted. What changed in this example?

- Tokens have already moved.
- The allowance is definitely recorded.
- A usable signed authorization exists; allowance remains zero.

The signature can be submitted later; signing is a separate stage.

### What does a request to “verify your wallet” establish?

- It must be a harmless login.
- Nothing about its safety until the requested authority is inspected.
- It requires sharing recovery words.

Marketing text does not define the signed operation.
```

## Takeaway

Read authority, scope, and persistence. A harmless-looking interaction can grant a durable power.

## Apply it

Explain why disconnecting a site, revoking an approval, and replacing a compromised signer solve different problems.
