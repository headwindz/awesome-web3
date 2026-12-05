---
term: "Wrapped Token"
topic: "tokens-nfts"
definition: "A token that represents an underlying asset in a different format or on a different network."
---

Wrapping may turn a native asset into a token on the same chain or represent an asset from another chain. Redemption depends on the wrapper contract, bridge, or custodian, and market parity can vary.

A wrapped representation can make an asset usable under another token interface or on a different chain. A [bridge](../../networks-scaling/bridge/en.md) version may depend on a custodian or contract redeeming the representation for the original, so the wrapper's backing matters.

## How a representation is created

A wrapping contract can accept an asset and issue an equivalent token under another interface. WETH, for example, lets users hold ETH value in a form that follows the ERC-20 interface. Other wrappers use custodians or bridges to represent an asset from a different chain.

## Why the unwrap matters

Before treating a wrapper as interchangeable with the original, trace the process for releasing what backs it. Local contract wrapping and cross-chain representations have different dependencies. Some depend on a custody arrangement or cross-chain message, and others redeem through a contract on the same network.

## What backs a token representation

An ETH wrapper can accept 1 ETH and issue 1 WETH, which a holder can later unwrap through the same contract. A cross-chain wrapped asset may instead rely on a custodian or bridge to hold its backing. In either case, look for who controls the backing and what the redemption path requires.

## Further reading

- [Ethereum on wrapped Ether](https://ethereum.org/what-is-ether/)
- [Ethereum on blockchain bridges](https://ethereum.org/bridges/)
