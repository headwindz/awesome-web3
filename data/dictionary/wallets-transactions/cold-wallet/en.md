---
term: "Cold Wallet"
topic: "wallets-transactions"
definition: "A cold wallet keeps signing keys offline. It can authorize a transaction that a separate online device broadcasts."
---

An offline signer sits in a drawer while an online app shows a new deposit. Receiving and observing payments require no signature from the device. Spending is when the signer comes back into the picture.

A hardware signing device can keep a [private key](../private-key/en.md) isolated while a connected app prepares the transaction. The device signs the data it is shown. Isolation protects the key, while reviewing the recipient and amount protects against signing the wrong instruction.

<Signer />

## Keeping signing separate from networking

A cold setup can construct a transaction on a connected computer and carry the unsigned data to an offline device. The offline device shows the fields it can interpret and signs after authorization. Only the signed transaction returns to the online computer for broadcasting. This reduces the number of systems that handle the private key.

## The recovery plan is part of the setup

If the signing device stops working, a backup or replacement signers must still be able to recover access. For a wallet derived from a recovery phrase, the phrase is sensitive even if the original device never goes online. A useful test is whether the owner can restore the expected addresses using the documented recovery process without exposing the backup to a connected service.

## Keeping signing away from an online device

A user prepares a payment in online wallet software and reviews the transaction on an offline signing device. The device returns a signature, and the online software broadcasts the signed transaction. Keeping the key offline reduces exposure to online theft, while checking the displayed destination still matters.

## Reviewing a transaction offline

An online workstation prepares a payment and passes it to an offline signer. Compare the recipient, amount, network and fee on the trusted signing display with the original invoice. Return only the signed transaction for broadcast. If the signer cannot display a contract action clearly, the offline workflow still leaves that action unverified.

## Further reading

- [Choosing a Bitcoin wallet](https://bitcoin.org/en/choose-your-wallet)
- [Ethereum wallet security and scam prevention](https://ethereum.org/security/)
