---
term: "Avalanche"
topic: "networks-scaling"
definition: "Avalanche is a network of blockchains. Its C-Chain runs Ethereum-compatible contracts and uses repeated sampling of validators to reach agreement."
---

An Avalanche user sees AVAX on the C-Chain and looks for the same funds on the P-Chain. The shared asset name can be confusing because each chain keeps its own records.

Avalanche supports networks with different rules. Its C-Chain runs [EVM](../../smart-contracts/evm-ethereum-virtual-machine/en.md) contracts, which lets Ethereum-style applications use familiar interfaces. A wallet still needs the correct network for the asset it holds, even if the receiving address looks identical.

<Avax />

## Which network handles the transaction

Avalanche's C-Chain runs an Ethereum-compatible execution environment. Other Avalanche chains can serve different protocol functions or application needs. A wallet connected to the C-Chain reads its accounts and fees from that chain, even when it uses the same address format as an Ethereum wallet.

## What EVM compatibility gives a developer

Compatibility can let developers reuse tooling and much of a contract's code. Assets, contract deployments, and chain state still belong to a particular network. Check the chain ID and the contract addresses before assuming an app or token is available in a deployment.

## Choosing the network behind an address

A wallet user may recognize Avalanche's C-Chain as an EVM environment and see a familiar address format. A blockchain elsewhere in the Avalanche ecosystem can have its own asset balances and rules. Choose the chain that the sender, recipient and application actually support.

## Tracing a transfer across the Primary Network

On Avalanche’s Primary Network, the C-Chain runs EVM contracts and the P-Chain tracks validator operations. A user moving AVAX between them may see an export recorded on the source before the destination import completes. Check both chain records when reconciling funds intended for staking.

## Further reading

- [Avalanche documentation](https://build.avax.network/docs)
- [Avalanche consensus protocols](https://build.avax.network/docs/quick-start/avalanche-consensus)
- [Avalanche C-Chain import and export examples](https://build.avax.network/docs/tooling/avalanche-sdk/client/clients/c-chain-client)
