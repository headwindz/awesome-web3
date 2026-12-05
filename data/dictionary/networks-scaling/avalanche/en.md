---
term: "Avalanche"
topic: "networks-scaling"
definition: "A blockchain platform with a general-purpose EVM chain and support for independently configured Avalanche L1 networks."
---

The C-Chain supports EVM contracts, while applications can also run on their own Avalanche L1s. A contract working on the C-Chain does not establish the validator configuration of another Avalanche chain.

Avalanche supports networks with different rules. Its C-Chain runs [EVM](../../smart-contracts/evm-ethereum-virtual-machine/en.md) contracts, which lets Ethereum-style applications use familiar interfaces. A wallet still needs the correct network for the asset it holds, even if the receiving address looks identical.

## Which network handles the transaction

Avalanche's C-Chain runs an Ethereum-compatible execution environment. Other Avalanche chains can serve different protocol functions or application needs. A wallet connected to the C-Chain reads its accounts and fees from that chain, even when it uses the same address format as an Ethereum wallet.

## What EVM compatibility gives a developer

Compatibility can let developers reuse tooling and much of a contract's code. Assets, contract deployments, and chain state still belong to a particular network. Check the chain ID and the contract addresses before assuming an app or token is available in a deployment.

## Choosing the network behind an address

A wallet user may recognize Avalanche's C-Chain as an EVM environment and see a familiar address format. A blockchain elsewhere in the Avalanche ecosystem can have its own asset balances and rules. Choose the chain that the sender, recipient and application actually support.

## Further reading

- [Avalanche documentation](https://build.avax.network/docs)
- [Avalanche consensus protocols](https://build.avax.network/docs/quick-start/avalanche-consensus)
