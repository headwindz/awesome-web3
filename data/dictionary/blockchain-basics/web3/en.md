---
term: "Web3"
topic: "blockchain-basics"
definition: "The vision of a decentralized internet built on blockchain technology where users own their data and digital assets. Web3 contrasts with Web2's centralized platforms, emphasizing user sovereignty, transparency, and decentralization."
---

A wallet can authorize actions across several apps that read the same blockchain. Each app may still rely on a hosted website, a remote node, or an administrator with upgrade powers, so the user’s actual control depends on the design.

A Web3 application may let a user connect a [wallet](../../wallets-transactions/wallet/en.md) and interact with a public contract while still relying on conventional web hosting and databases. The term covers projects with very different levels of user control.

## Following one action through the stack

Consider a marketplace that reads a token balance from a blockchain. The site serves the interface, a node provides chain data, the wallet shows the action for review, and a smart contract executes the action if it passes the rules. Each component controls a different part of the experience. The site can go offline even when the balance and contract still exist.

## Where the user has control

A key question is whether a user can reach the same assets or state through another interface. Public contract addresses and shared standards can make that possible. Upgrade keys, custodial accounts, or offchain data can still constrain it. Examining one concrete action gives a clearer picture than the project's use of the label Web3.

## A shared ticket record across apps

Suppose one app issues a ticket to a wallet and a second app reads ownership from the same blockchain. The second app can verify the holder using a wallet signature. The ticket's onchain record is portable, while the artwork, interface and admission policy can still depend on specific operators.

## Further reading

- [Ethereum introduction to Web3](https://ethereum.org/web3/)
- [Ethereum introduction to dapps](https://ethereum.org/developers/docs/dapps/)
