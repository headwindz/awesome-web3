---
term: "链 ID"
topic: "networks-scaling"
definition: "链 ID 用来标识网络。以太坊类钱包把它纳入交易签名，防止同一笔交易被拿到 ID 不同的链上重复使用。"
aliases: ["Chain Identifier"]
---

同一个地址可以出现在两张网络上。钱包准备以太坊交易时会写入数字形式的链 ID，让签名和目标链关联起来。

<Network />

## 为什么地址相同还要选网络

[钱包](../../wallets-transactions/wallet/zh.md)根据选择的网络向相应节点查询余额、估算手续费和广播交易。链 ID 参与签名，可以限制交易被拿到使用其他 ID 的网络上重复执行。

链 ID 只是一项标识。添加网络时还要核对节点服务的来源和目标合约，因为同一个数字本身无法保证服务可信。

## 怎样避免读错部署记录

开发者只按应用名保存合约地址，测试版一部署就覆盖了正式版记录。按链 ID 和应用版本共同建索引，界面读取当前连接的网络后就能选择对应部署。若多条私链复用同一 ID，还需要额外标识。

## Further reading

- [EIP-155 chain ID replay protection](https://eips.ethereum.org/EIPS/eip-155)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
