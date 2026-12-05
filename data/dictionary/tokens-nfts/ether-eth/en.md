---
term: "Ether (ETH)"
topic: "tokens-nfts"
definition: "The native asset of Ethereum, used to pay network fees and stake in proof of stake."
aliases: ["ETH"]
---

Ethereum records ETH balances directly in its account state. On Ethereum mainnet, fees are paid in ETH even when a transaction moves an ERC-20 token. WETH represents ETH through a token contract so apps can work with it through the ERC-20 interface.

An Ethereum user can hold ETH without interacting with a token contract because the network tracks account balances directly. A [wrapped token](../wrapped-token/en.md) such as WETH represents ETH under a contract interface useful to some applications.

## How ETH enters a transaction

On Ethereum, network fees are denominated in ETH. An account can send ETH directly or call contracts that move other assets while using ETH for execution fees. Protocol staking also uses ETH, giving it a role outside application balances and trading pairs.

## ETH and wrapped ETH in applications

Some contracts expect an ERC-20 interface and use wrapped ETH for that purpose. A wallet may display both positions as related values while tracking them through different ledger mechanisms. Use the token contract or native balance field to identify which form a particular action requires.

## Reading balance changes after sending ETH

If you send 0.1 ETH, the recipient can receive that transfer amount while your balance falls by 0.1 ETH plus the transaction fee. ETH serves both as the amount being moved and as the native asset used to pay execution fees.

## Further reading

- [Ethereum.org guide to ether](https://ethereum.org/what-is-ether/)
- [Ethereum proof-of-stake overview](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
