---
term: "HD Wallet"
topic: "wallets-transactions"
definition: "A hierarchical deterministic (HD) wallet derives a tree of keys from one seed. The same seed and derivation path reproduce the same keys."
aliases: ["Hierarchical Deterministic Wallet","Derivation Path"]
---

A restored wallet shows the first account but misses the second. Compatible wallets can derive many accounts from one backup, and the software needs to look along the same numbered branches to find them.

An HD wallet derives a tree of keys from one seed. When importing a [seed phrase](../seed-phrase/en.md) into another app, the app must use the same derivation path to recreate the addresses a user expects to see.

<Restore />

## A tree of keys from one backup

A hierarchical deterministic wallet starts with shared root material and derives child keys using defined paths. It can generate a new receive address without requiring a fresh recovery backup for each address. Compatible software can derive those same addresses later if it has the required secret material and follows the same paths.

## Why two wallets can show different accounts

The derivation path can identify a network convention, an account, a change branch, and an address index. Wallet applications can choose different defaults for those fields or scan different ranges. Write down the recovery requirements for the wallet you use so that a restore can find the expected accounts and their change addresses.

## How one backup can recover several addresses

A wallet can derive its first and second receiving addresses from the same root using different derivation paths. Restoring the backup in compatible software can recover those addresses if it uses the expected paths and any required passphrase. The backup therefore covers more than the address currently on screen.

## Why recovery stops before a used address

BIP-44 discovery uses a gap limit of 20 consecutive unused external addresses. A wallet scanning an account can stop before a later address that received funds after a large unused gap. When reconciling a backup, compare the original account path and the wallet’s supported discovery settings with known receiving addresses.

## Further reading

- [BIP-32 hierarchical deterministic wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [BIP-44 multi-account derivation paths](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)
