---
term: "链 ID"
topic: "networks-scaling"
definition: "在签署交易时区分不同以太坊兼容链的数字标识符。"
aliases: ["Chain Identifier"]
---

EIP-155 将链式识别符引入受保护的遗留交易签名，较新的交易类型将它作为一个字段。两个网络可能有相似的地址和不同的连锁身份证。包括链式识别码使一个链式的签名不适合用不同的识别码在另一个链式重放。

两个EVM网络可以使用相同的地址格式，但不同的链号使交易签名与预定的网络连接。配置[钱包](../../wallets-transactions/wallet/zh.md)或 RPC 连接时检查链条标识。

## 为何要签名

EVM交易可包括一个链号，因此授权须与交易规则规定的网络识别码挂钩。钱包在组成签名请求时使用选中的链。第二个链条上的匹配地址 仍然属于那链条的单独状态

## 校验信件时

一些结构化的签字在其域内还带有链式识别码。应用程序必须验证它所期望的域名，并应用它自己的重播保护。当钱包连接到错误的链条时，请检查数字标识符以及人可读网络标签。

## 钱包如何区分两个 EVM 网络

两个网络可以使用相同的账户地址格式，因此钱包也可以跟踪他们的链条 ID。在一个链条ID上签名的交易，在相应的重放保护签名规则下使用不同的ID在链条上被否决。显示的余额仍取决于钱包查询的网络。

## Further reading

- [EIP-155 chain ID replay protection](https://eips.ethereum.org/EIPS/eip-155)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
