---
term: "Seed Phrase"
topic: "wallets-transactions"
definition: "A human-readable sequence of words used to recover the signing keys of a compatible wallet."
---

In a BIP-39 wallet, the mnemonic and optional passphrase produce a seed, which a hierarchical wallet can use to derive many keys. Recovery needs the matching passphrase and derivation convention when applicable.

A wallet can derive many keys and addresses from the same recovery phrase. Restoring it in a compatible [HD wallet](../hd-wallet/en.md) can recreate those accounts, although the derivation paths and any extra passphrase must match.

## Restoring accounts from a backup

A compatible wallet can use the recovery words and any required passphrase to derive its keys again. Account paths and wallet conventions determine which addresses it shows. If the first visible address differs after restoration, the wallet may be using another derivation path or account index, even when the words are correct.

## What failure looks like

A mistyped or incomplete phrase may fail the wallet's checks. A valid phrase combined with a different optional passphrase can derive a different wallet. A backup is useful only if the owner can reproduce the intended accounts. Treat the words as signing material because access to them can transfer control independently of the original device.

## Restoring the same keys on a replacement device

If a phone fails, a compatible wallet can reconstruct keys from the correct recovery phrase and any required passphrase. It can then query the chain for balances. Anyone with the same recovery information can do the same, so a backup must stay private even after the original device is gone.

## Further reading

- [BIP-39 mnemonic specification](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [BIP-32 hierarchical wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
