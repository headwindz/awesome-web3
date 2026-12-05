---
term: "魏"
topic: "wallets-transactions"
definition: "以太币的最小计量单位，以密码学先驱魏岱命名。1 ETH 等于 10 的 18 次方 Wei，合约可用它进行精确的整数计算。"
---

以太坊 RPC的回复可以以 Wei 表示的十六进制整数返回余额。使用整数后，应用程序在以ETH格式格式化之前，代表微小的数值，并精确计算。

一个[以太币](../../tokens-nfts/ether-eth/zh.md)等于10^18微米。因此，合同可以使用整数计算小部分，而钱包可以将这些整数转换为用户的小数显示。

## 读取ETH 值后面的整数

以太坊 表示本地数量为微数。显示0.01 ETH相当于10,000,000,000,000 wei。准备数额的代码应该将小数输入解析成整数表示法。普通的浮点算术可以对签名、收费和平衡需要保持精确度的数值进行舍入。

## 单位描述的数量

JSON-RPC的回复可将微量编码为十六进制整数。收费价格也可以以每燃料微量表示，而总收费在用燃料乘法后以微量表示。ERC-20 合同可以选择不同的显示精度，所以从一个符号平衡需要的整数，即符号的十进制。

## 软件返回的读数结余

以太坊 RPC的答复可以报告，余额为150 000 000 000 000 wei。钱包除以一个 Quintillion 以显示 1.5 ETH。整个Wei系统给软件一个精确的整数表示，以最小的数量表示。

## Further reading

- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
