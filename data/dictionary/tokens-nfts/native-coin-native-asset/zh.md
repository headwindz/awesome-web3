---
term: "原生币与原生资产"
topic: "tokens-nfts"
definition: "原生资产由区块链协议直接记账，网络通常用它收取交易手续费。"
aliases: ["Native Asset","Native Currency"]
---

钱包把 ETH 和 WETH 列成两行。查第一行时直接读取以太坊账户余额，查第二行时则要向代币合约查询。

<Coin />

## 为什么同一个钱包要查两处

原生资产余额由网络本身维护。WETH 这类 [ERC-20](../erc-20/zh.md) 代币则由各自的合约维护，每个合约都有独立的余额表。

发起普通以太坊交易时，即使 WETH 余额充足，也可能因为缺少付手续费的 ETH 而无法发送。

## 代币有余额却转不出去

钱包在以太坊上持有五百枚代币，却没有 ETH。普通账户自行付费时，调用代币合约转账仍要消耗 ETH。支持代付的钱包可能安排其他人承担费用。排查转账失败时，要先确认网络和实际付费方。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [Ethereum gas payments](https://ethereum.org/developers/docs/gas/)
