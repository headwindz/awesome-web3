---
term: "Ether (ETH)"
topic: "tokens-nfts"
definition: "Ether (ETH) is Ethereum’s native currency. Users pay network fees in ETH and validators stake it to participate in consensus."
aliases: ["ETH"]
---

Suppose you send 1 ETH and pay 0.002 ETH in fees. Your balance falls by 1.002 ETH, while the recipient gets 1 ETH. Both amounts use the same asset for different purposes.

An Ethereum user can hold ETH without interacting with a token contract because the network tracks account balances directly. A [wrapped token](../wrapped-token/en.md) such as WETH represents ETH under a contract interface useful to some applications.

<Receipt />

## How ETH enters a transaction

On Ethereum, network fees are denominated in ETH. An account can send ETH directly or call contracts that move other assets while using ETH for execution fees. Protocol staking also uses ETH, giving it a role outside application balances and trading pairs.

## ETH and wrapped ETH in applications

Some contracts expect an ERC-20 interface and use wrapped ETH for that purpose. A wallet may display both positions as related values while tracking them through different ledger mechanisms. Use the token contract or native balance field to identify which form a particular action requires.

## Reading balance changes after sending ETH

If you send 0.1 ETH, the recipient can receive that transfer amount while your balance falls by 0.1 ETH plus the transaction fee. ETH serves both as the amount being moved and as the native asset used to pay execution fees.

## Reconciling a sender’s ETH balance

A wallet sends 0.2 ETH and uses 21,000 gas at an effective 20 gwei per gas. The execution charge is 0.00042 ETH. With no other transfers, a starting balance of one ETH becomes 0.79958 ETH. The recipient sees the full 0.2 ETH.

## Further reading

- [Ethereum.org guide to ether](https://ethereum.org/what-is-ether/)
- [Ethereum proof-of-stake overview](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum gas accounting](https://ethereum.org/developers/docs/gas/)
