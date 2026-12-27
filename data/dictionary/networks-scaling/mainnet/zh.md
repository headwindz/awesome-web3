---
term: "主网"
topic: "networks-scaling"
definition: "主网是区块链正式运行的网络，在这里发出的交易会改变真实资产的余额。"
---

演练和正式上线用的是同一份代码。主网开售时，库存仍以正式合约里的记录为准。演练订单留在测试环境里。

<Network />

## 上线后哪些东西要重查

主网有自己的账本、合约部署和实际资产。[测试网](../testnet/zh.md)里领到的币和设置过的授权不会自动出现在主网。

核对一笔正式订单时，需要确认钱包当前网络、正式合约地址和交易回执。测试环境跑通过只能说明当时那套条件下的结果。

## 怎样验收正式部署

发布团队记录预期的链 ID、部署交易和合约地址。应用切到正式环境后，通过应用读取该地址的代码和一个已知配置值。这样能发现一种常见的配置错误，即钱包已连接主网，后台服务却仍在读取测试数据。

## Further reading

- [Ethereum networks](https://ethereum.org/developers/docs/networks/)
- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIPS/eip-155)
