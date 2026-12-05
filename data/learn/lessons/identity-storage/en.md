---
title: Identity and decentralized storage
objectives:
  - 'Explain issuer, holder, and verifier roles'
  - Distinguish content addressing from storage guarantees
  - Apply data minimization to credentials
---

A credential’s truth, a file’s integrity, and its availability require different evidence.

## Identity is a collection of claims

An address demonstrates a cryptographic control relationship, not automatically a person’s name, age, or qualification. An issuer can make a signed claim, a holder can present it, and a verifier can evaluate it. The verifier must decide whether that issuer is trustworthy for that particular claim. A technically valid signature does not make an unknown issuer’s diploma meaningful.

## A credential has lifecycle questions

A verifier may need to check authenticity, validity dates, status or revocation, subject binding, and the presentation context. Copying a document is not always equivalent to proving that the intended holder presented it. Privacy-preserving designs can reveal selected facts, but the actual mechanism matters. Blockchain use is not required for every verifiable credential system.

## A content address identifies bytes

IPFS uses content addressing and peer-to-peer retrieval mechanisms. A content identifier helps identify and verify the data being requested rather than merely locating a file at one company’s URL. If the content changes, its content-derived reference changes. This can improve integrity checking, but a reference is not the file itself and cannot supply missing bytes when no provider retains them.

## Retention and access still need a plan

Pinning tells an IPFS node to retain content according to its configuration. A remote pinning service adds a provider relationship. Gateways affect how users retrieve data, and access can fail even when another copy exists somewhere. Encryption, distribution, and payment for retention are separate design decisions. “Stored on IPFS” is not enough to establish confidentiality or perpetual availability.

## Minimize what becomes permanent

Publishing personal data in a public, widely replicated system can create lasting privacy costs. A credential need not place all its contents onchain to support verification. Ask which claims must be shared, with whom, for how long, and how status is checked. Hashing low-entropy personal data is not automatically anonymization, because guesses can be hashed and compared.

```learn-demo
### Verify a claim without confusing it with its file

Fictional course credential. No personal data or credential is created or transmitted.

- Issuer claim
- Holder presentation
- Verifier checks
- Storage state

### Issue | An issuer signs a claim

The issuer says the holder completed a course. Signature validity and issuer trust are distinct.

Claim issued

- Course completed
- Not presented
- Unknown issuer trust
- File retained

### Present | The holder presents relevant evidence

The verifier should ask for the necessary claim, not every unrelated personal detail.

Minimize disclosure

- Signed claim
- Completion only
- Context + authenticity
- Content identifier

### Check | Evaluate the issuer and lifecycle

An authentic, unexpired claim from a trusted issuer may satisfy the verifier’s policy.

Policy decision

- Trusted issuer
- Bound presentation
- Status checked
- Bytes verified

### Unavailable | A reference cannot replace missing bytes

If nobody retains the file, the identifier remains but retrieval can fail. Integrity and availability differ.

Availability failure

- Claim reference
- Cannot retrieve file
- Cannot inspect bytes
- No provider retains it
```

```learn-quiz
### Does a valid diploma signature prove the issuer is a recognized school?

- Yes, mathematics accredits every issuer.
- No. Issuer trust must be evaluated separately.
- Only if the diploma uses an NFT.

Authenticity and the credibility of a claim differ.

### What does an IPFS content identifier guarantee by itself?

- A content reference, not permanent retention.
- That every node stores the full file forever.
- That the file is private.

Storage, retrieval, integrity, and confidentiality are separate.

### Must all verifiable credential contents be on a blockchain?

- Yes, including every personal detail.
- No. Verification can use other architectures and minimize disclosure.
- Only for educational claims.

The credential model does not require universal public publication.
```

## Takeaway

Ask who asserts a claim, why that issuer is trusted, what is disclosed, and who keeps the supporting bytes available.

## Apply it

Design a fictional age-eligibility check that reveals less than an entire identity document. State what the verifier still needs to trust.
