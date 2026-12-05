---
term: "Public Key"
topic: "wallets-transactions"
definition: "A value derived from a private key that lets others verify signatures."
---

A public key lets others verify signatures. Ethereum derives the familiar account address from the public key, so the address a recipient shares is usually a shorter derived identifier.

A signature verifier uses a public key to check that the signer controlled the corresponding private key. Many chains derive an [address](../address/en.md) from a public key or related data, so the two values are connected but can use different formats.

## What verification proves

Given a message and signature, a verifier uses the public key to check whether the matching signing key authorized that data. The network can perform the check without receiving the private key. This is how many blockchains allow many independent nodes to check the same payment authorization.

## How an address fits in

Bitcoin and Ethereum can derive addresses from public-key-related data, with different conventions. The address is the handle someone commonly shares to receive funds. The protocol determines when a public key is revealed or recovered and how it relates to the address or spending condition. Read the chain's address format before interpreting one string as the other.

## What a verifier learns from public information

A recipient can check that a message was signed by the key corresponding to a known public key. This proves authority over the signing key under the signature scheme. The recipient may still need other evidence to link that public key with a particular person or organization.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
