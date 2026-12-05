---
term: "Private Key"
topic: "wallets-transactions"
definition: "A secret value used to create digital signatures that can authorize actions for an account."
---

A key can authorize a spend by producing a signature valid for the account. Wallet recovery may regenerate the key from a backup or allow a recovery policy to replace a signer.

A wallet uses a private key to produce a [digital signature](../digital-signature/en.md), which others can verify without learning the key. Anyone who gains control of that key can generally authorize the same actions as its original holder.

## What stays with the signer

When a wallet signs a payment, the network receives the transaction and signature. Verifiers can check authorization using public information. The signing key stays on the device or in the custody system. This split allows a person to authorize a transfer without handing peers the ability to sign future transfers.

## Why recovery material carries the same authority

A recovery phrase can derive a sequence of private keys in a typical deterministic wallet. Anyone who obtains the material and required parameters may be able to reproduce the same signing authority. Changing a wallet application's password can protect access to that local copy. A compromised key itself is replaced by moving control to fresh credentials.

## What possession of a key allows

A wallet uses a private key to authorize a spend with a signature. The network can verify that signature using public information. Someone who copies the key can create signatures too, so safeguarding the key matters even if an account is already visible in an explorer.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
