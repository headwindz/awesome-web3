---
term: "Hot Wallet"
topic: "wallets-transactions"
definition: "A cryptocurrency wallet that is connected to the internet, allowing quick access to funds. Hot wallets are convenient for frequent transactions but are more vulnerable to hacking compared to cold wallets."
---

Browser and mobile wallets often have signing keys available on an internet-connected device. A malicious site, extension, or signed request can affect what the user authorizes.

A hot wallet can sign promptly because its signing keys are available to a connected device or service. That convenience also gives malicious software or a compromised session more opportunities to reach the signer than in a [cold wallet](../cold-wallet/en.md) setup.

## Why the signer stays online

A phone wallet or browser extension often keeps a signer ready to approve transactions while the rest of the device is connected to the internet. That makes routine interactions convenient. It also means software on the device can influence what the person sees or try to reach the signing environment.

## The permission can outlast the session

Unlocking a hot wallet lets its owner approve actions. Some of those actions grant permissions that remain active onchain even after the wallet is locked, such as an ERC-20 allowance. Signing controls, device security, and reviewing past permissions address different parts of the wallet's exposure.

## Why an app wallet can sign quickly

A phone wallet can sign immediately because its key is accessible on a connected device. This is convenient for daily transactions. It also means device compromise or a mistaken approval can affect the funds that the wallet controls.

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Ethereum wallet security and scam prevention](https://ethereum.org/security/)
