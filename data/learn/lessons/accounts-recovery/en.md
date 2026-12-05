---
title: 'Accounts, keys, and recovery'
objectives:
  - 'Distinguish account, address, key, and recovery material'
  - Explain why recovery settings matter
  - 'Compare phrase, custodial, and smart-account recovery'
---

Follow one backup into multiple accounts, and separate recovery material from an app password.

## An account is a record, not an installation

In Ethereum’s simple externally owned account model, the network stores state such as balance and nonce at an address. A signing key authorizes transactions. The wallet application helps manage that key and read state. Reinstalling an interface does not create the old key again unless a recovery path supplies the necessary signing material. Other account models can use different authorization rules.

## One backup can lead to many keys

Many wallets derive several keys and addresses from a common seed using standardized derivation paths. A recovery phrase is one way to encode material used to reconstruct that seed. It is not generally identical to one account’s private key. Recovering the right phrase with a different path, account index, or required passphrase can reveal a different set of addresses.

## A local password has a narrower job

An app password often protects encrypted key material on one device. Changing it can protect that installation, but does not replace the keys an attacker already copied. A backup can recover authority on another compatible device without that local password. This is why a password reset, a key rotation, and a recovery procedure must not be treated as the same action.

## Recovery depends on the arrangement

A custodial service may verify identity and restore access to its own records. A smart account may use guardians, several signers, or another configured rule. A hardware wallet may support restoring compatible backup material on another device. None of these should be inferred from the word wallet. Identify who can authorize recovery and which independent secrets or services must survive.

## Practice without exposing a secret

Use the fictional diagram to explain the relationship between backup, derivation, address, and state. Never paste real recovery material into a lesson or an unfamiliar website. For an actual setup, use the provider’s verified instructions and understand what a recovery test reveals. A public address can locate a record, but cannot recreate a missing private signing key.

```learn-demo
### Recover authority, then find the same record

Symbolic recovery material only. This page never asks for or generates a real recovery phrase.

- Backup material
- Derivation settings
- Signing account
- Network record

### Separate | Name the four objects

A backup is separate from the path used to derive a particular account.

Distinct objects

- Fictional seed A
- Path /0
- Address A0
- A0: 2 ETH

### Derive | Derive a second account

Changing the account index yields another key and address, not a transfer from A0.

Different account

- Fictional seed A
- Path /1
- Address A1
- A0: 2 · A1: 0

### Restore | Use the original settings

The same material and settings reproduce the original authority. The network record did not move.

Recovered access

- Fictional seed A
- Path /0
- Address A0
- A0: 2 ETH

### Lose | An address is insufficient

Knowing the public address can reveal a balance but cannot reconstruct missing signing material.

Record ≠ authority

- Unavailable
- Known path
- Address A0
- Still 2 ETH
```

```learn-quiz
### Does changing an app password rotate a copied signing key?

- No. The copied key may still authorize requests.
- Yes, on every network automatically.
- Only after hiding the asset.

Installation protection and network authority are different.

### Why might correct backup words show an unexpected account?

- The blockchain deleted the old address.
- The derivation settings or required passphrase may differ.
- Every compatible wallet must show identical account lists.

Recovery requires matching material and relevant settings.

### What can a public address recover by itself?

- Every private key for that account.
- A view of public state, not the private signing authority.
- The wallet’s local password.

Addresses locate records; they are not recovery secrets.
```

## Takeaway

Recovering access means reconstructing or reconfiguring authority under the account’s actual control model.

## Apply it

Write a recovery dependency list for a fictional account. Which device, secret, setting, or person must remain available?
