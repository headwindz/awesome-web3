---
term: "MetaMask"
topic: "wallets-transactions"
definition: "MetaMask is a wallet that connects accounts to blockchain apps. It presents requests to connect, sign messages or submit transactions for your approval."
---

You import an existing account into MetaMask. Its past transfers appear without anyone sending them again. The app reads records already associated with the address on the selected network.

MetaMask can ask a website which network and account it wants to use, then present signing requests to the user. Its interface helps manage the account, while the underlying authority depends on the [private key](../private-key/en.md) or signing device.

<Network />

## The wallet's role in an application

A website can ask the wallet to share a selected address, request a transaction, or ask for a message signature. The wallet mediates these requests and displays information about what it has been asked to authorize. A network provider supplies blockchain data and can broadcast the result once the user confirms.

## Connecting and signing are different actions

A connection lets a site learn account information it needs to build a request. The transaction or signature prompt is the point at which the site asks for authorization. Review the network, destination, and method where available. A signature can matter outside the wallet interface if a contract or app accepts it as permission.

## Following a connection and a signature

A DApp asks MetaMask to connect so it can learn which account to display. Later it asks for a particular signature or transaction. Connecting and authorizing are separate prompts, and reviewing the selected network and requested action helps you understand which permission is being granted.

## When one account is missing after recovery

A MetaMask installation can display accounts derived from a recovery phrase alongside a separately imported account and a connected hardware wallet. Restoring the phrase recreates only its own derived accounts. Compare the missing public address with earlier records to determine which original signing method belongs to it.

## Further reading

- [MetaMask getting started](https://support.metamask.io/start/getting-started-with-metamask/)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
- [MetaMask on local wallet data and recovery](https://support.metamask.io/configure/wallet/how-to-reset-your-wallet/)
