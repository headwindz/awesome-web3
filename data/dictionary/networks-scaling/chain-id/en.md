---
term: "Chain ID"
topic: "networks-scaling"
definition: "A numeric identifier used to distinguish Ethereum-compatible chains in transaction signing."
aliases: ["Chain Identifier"]
---

EIP-155 introduced the chain ID into protected legacy transaction signatures, and newer transaction types carry it as a field. Two networks can have similar-looking addresses and different chain IDs. Including the chain ID makes a signature for one chain unsuitable for replay on another with a different ID.

Two EVM networks can use the same address format, but distinct chain IDs let transaction signatures be bound to the intended network. Check the chain ID when configuring a [wallet](../../wallets-transactions/wallet/en.md) or RPC connection.

## Why the number is signed

An EVM transaction can include a chain ID so the authorization is bound to that network's identifier under the transaction rules. A wallet uses the selected chain when forming the signed request. A matching address on a second chain still belongs to that chain's separate state.

## When verifying a message

Some structured signatures also carry a chain ID in their domain. An application must verify the domain it expects and apply its own replay protection. When a wallet is connected to the wrong chain, check the numeric identifier as well as the human-readable network label.

## How a wallet distinguishes two EVM networks

Two networks can use the same account address format, so a wallet also tracks their chain IDs. A transaction signed for one chain ID is rejected on a chain using a different ID under the corresponding replay-protected signing rules. The balance shown still depends on which network the wallet is querying.

## Further reading

- [EIP-155 chain ID replay protection](https://eips.ethereum.org/EIPS/eip-155)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
