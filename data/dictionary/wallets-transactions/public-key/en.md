---
term: "Public Key"
topic: "wallets-transactions"
definition: "A public key lets others verify signatures made with the matching private key. Some networks also use it to derive an address."
---

A club publishes a verification key. Members can check a signed notice themselves, provided they know that key belongs to the club. Verifying the signature and identifying the key’s owner are separate checks.

A signature verifier uses a public key to check that the signer controlled the corresponding private key. Many chains derive an [address](../address/en.md) from a public key or related data, so the two values are connected but can use different formats.

<Verify />

## What verification proves

Given a message and signature, a verifier uses the public key to check whether the matching signing key authorized that data. The network can perform the check without receiving the private key. This is how many blockchains allow many independent nodes to check the same payment authorization.

## How an address fits in

Bitcoin and Ethereum can derive addresses from public-key-related data, with different conventions. The address is the handle someone commonly shares to receive funds. The protocol determines when a public key is revealed or recovered and how it relates to the address or spending condition. Read the chain's address format before interpreting one string as the other.

## What a verifier learns from public information

A recipient can check that a message was signed by the key corresponding to a known public key. This proves authority over the signing key under the signature scheme. The recipient may still need other evidence to link that public key with a particular person or organization.

## Verifying a release announcement

A maintainer publishes a public key through the project’s established channels and signs a release manifest. A verifier checks the exact manifest against that key. If a replacement key appears only beside the new download, first confirm the change through a previously trusted channel. Verification depends on the key’s association with the maintainer.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
