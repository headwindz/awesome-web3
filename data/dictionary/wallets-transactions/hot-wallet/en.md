---
term: "Hot Wallet"
topic: "wallets-transactions"
definition: "A hot wallet keeps signing capability on an internet-connected device, making frequent payments convenient while exposing keys to risks on that device."
---

Your phone signs a payment while connected to the internet. Locking the app between uses limits access, but the key is still used on a connected device when you approve a payment.

A hot wallet can sign promptly because its signing keys are available to a connected device or service. That convenience also gives malicious software or a compromised session more opportunities to reach the signer than in a [cold wallet](../cold-wallet/en.md) setup.

<Signer />

## Why the signer stays online

A phone wallet or browser extension often keeps a signer ready to approve transactions while the rest of the device is connected to the internet. That makes routine interactions convenient. It also means software on the device can influence what the person sees or try to reach the signing environment.

## The permission can outlast the session

Unlocking a hot wallet lets its owner approve actions. Some of those actions grant permissions that remain active onchain even after the wallet is locked, such as an ERC-20 allowance. Signing controls, device security, and reviewing past permissions address different parts of the wallet's exposure.

## Why an app wallet can sign quickly

A phone wallet can sign immediately because its key is accessible on a connected device. This is convenient for daily transactions. It also means device compromise or a mistaken approval can affect the funds that the wallet controls.

## Setting an operating balance

A service processes 40 routine payouts of 25 units each day. A wallet holding one day’s expected payouts needs 1,000 units plus fee reserves. If replenishment requires two approvals, plan for their availability. Review existing spending permissions too, since a refill can make a previously unused allowance spendable.

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Ethereum wallet security and scam prevention](https://ethereum.org/security/)
