---
term: "HD Wallet"
topic: "wallets-transactions"
definition: "A hierarchical deterministic wallet that derives a tree of keys from a common root."
aliases: ["Hierarchical Deterministic Wallet","Derivation Path"]
---

Derivation paths select a branch and key index. Wallet software can organize those paths by chain, account, and address. Recovery requires the same root seed material and the relevant derivation paths, which is why the same recovery phrase can display different addresses in wallets configured differently.

An HD wallet derives a tree of keys from one seed. When importing a [seed phrase](../seed-phrase/en.md) into another app, the app must use the same derivation path to recreate the addresses a user expects to see.

## A tree of keys from one backup

A hierarchical deterministic wallet starts with shared root material and derives child keys using defined paths. It can generate a new receive address without requiring a fresh recovery backup for each address. Compatible software can derive those same addresses later if it has the required secret material and follows the same paths.

## Why two wallets can show different accounts

The derivation path can identify a network convention, an account, a change branch, and an address index. Wallet applications can choose different defaults for those fields or scan different ranges. Write down the recovery requirements for the wallet you use so that a restore can find the expected accounts and their change addresses.

## How one backup can recover several addresses

A wallet can derive its first and second receiving addresses from the same root using different derivation paths. Restoring the backup in compatible software can recover those addresses if it uses the expected paths and any required passphrase. The backup therefore covers more than the address currently on screen.

## Further reading

- [BIP-32 hierarchical deterministic wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [BIP-44 multi-account derivation paths](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)
