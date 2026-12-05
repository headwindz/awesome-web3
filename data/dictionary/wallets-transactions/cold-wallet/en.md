---
term: "Cold Wallet"
topic: "wallets-transactions"
definition: "A wallet setup that keeps transaction-signing keys offline."
---

A cold setup keeps signing keys offline. An online device can prepare an unsigned transaction and broadcast the result after an isolated device signs it. The backup and the data being signed still matter.

A hardware signing device can keep a [private key](../private-key/en.md) isolated while a connected app prepares the transaction. The device signs the data it is shown. Isolation protects the key, while reviewing the recipient and amount protects against signing the wrong instruction.

## Keeping signing separate from networking

A cold setup can construct a transaction on a connected computer and carry the unsigned data to an offline device. The offline device shows the fields it can interpret and signs after authorization. Only the signed transaction returns to the online computer for broadcasting. This reduces the number of systems that handle the private key.

## The recovery plan is part of the setup

If the signing device stops working, a backup or replacement signers must still be able to recover access. For a wallet derived from a recovery phrase, the phrase is sensitive even if the original device never goes online. A useful test is whether the owner can restore the expected addresses using the documented recovery process without exposing the backup to a connected service.

## Keeping signing away from an online device

A user prepares a payment in online wallet software and reviews the transaction on an offline signing device. The device returns a signature, and the online software broadcasts the signed transaction. Keeping the key offline reduces exposure to online theft, while checking the displayed destination still matters.

## Further reading

- [Choosing a Bitcoin wallet](https://bitcoin.org/en/choose-your-wallet)
- [Ethereum wallet security and scam prevention](https://ethereum.org/security/)
