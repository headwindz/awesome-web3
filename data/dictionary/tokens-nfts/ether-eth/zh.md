---
term: "以太币"
topic: "tokens-nfts"
definition: "以太坊的原生资产，用于支付网络费用和参与权益证明质押。"
aliases: ["ETH"]
---

以太坊将ETH余额直接记录在其账户状态中。在以太坊主网上，即使交易转移了EMC-20标记，也用ETH支付费用。WETH代表ETH通过代币合约，所以应用程序可以通过 ERC-20 接口与它合作。

以太坊用户可以持有ETH而不与代币合约进行互动，因为网络直接跟踪账户余额。[封装代币](../wrapped-token/zh.md),如WETH,是合同界面下的ETH,对某些应用有用。

## ETH 如何进行交易

在以太坊，网络收费以ETH计价。账户可直接发送ETH,或调用转移其他资产的合同，同时使用ETH支付执行费。《议定书》还使用ETH,使其在应用平衡和贸易对子之外发挥作用。

## 应用中的ETH和包装ETH

有些合同要求有一个ERC-20接口，并为此目的使用包装的ETH。钱包可以将这两个位置作为相关值显示，同时通过不同的账本机制对其进行跟踪。使用代币合约或本地平衡字段确定特定行动所要求的形式。

## 发送 ETH 后读取平衡变化

如果您发送0.1ETH, 接收人可以收到转账金额，而您的余额减少0.1ETH加上交易费。ETH既是转移的金额，也是用来支付执行费的本地资产。

## Further reading

- [Ethereum.org guide to ether](https://ethereum.org/what-is-ether/)
- [Ethereum proof-of-stake overview](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
