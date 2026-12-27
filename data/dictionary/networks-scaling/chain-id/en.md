---
term: "Chain ID"
topic: "networks-scaling"
definition: "A chain ID identifies a network. Ethereum-style wallets include it in transaction signatures to limit reuse on other chains with different IDs."
aliases: ["Chain Identifier"]
---

The same address can appear on two networks. A wallet preparing an Ethereum transaction includes a numeric network identifier so the signature can be tied to the intended chain.

Two EVM networks can use the same address format, but distinct chain IDs let transaction signatures be bound to the intended network. Check the chain ID when configuring a [wallet](../../wallets-transactions/wallet/en.md) or RPC connection.

<Network />

## Why the number is signed

An EVM transaction can include a chain ID so the authorization is bound to that network's identifier under the transaction rules. A wallet uses the selected chain when forming the signed request. A matching address on a second chain still belongs to that chain's separate state.

## When verifying a message

Some structured signatures also carry a chain ID in their domain. An application must verify the domain it expects and apply its own replay protection. When a wallet is connected to the wrong chain, check the numeric identifier as well as the human-readable network label.

## How a wallet distinguishes two EVM networks

Two networks can use the same account address format, so a wallet also tracks their chain IDs. A transaction signed for one chain ID is rejected on a chain using a different ID under the corresponding replay-protected signing rules. The balance shown still depends on which network the wallet is querying.

## Keeping deployment records separate

A developer stores contract addresses under the application name alone. Deploying a test version overwrites the production entry. Keying the registry by chain ID and application version lets the interface select the right deployment after checking the connected provider. Private networks that reuse an ID need an additional identifier.

## Further reading

- [EIP-155 chain ID replay protection](https://eips.ethereum.org/EIPS/eip-155)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
