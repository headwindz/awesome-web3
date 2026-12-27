---
term: "BNB Chain 网络"
topic: "networks-scaling"
definition: "BNB Chain 是一个区块链生态，其中的 BNB 智能链支持兼容以太坊的合约，用户用 BNB 支付手续费。"
---

钱包里既有 BNB 智能链上的代币，也有以太坊上的 ETH。看到手续费不足，先看转账在哪条链执行。BNB 智能链通常用 BNB 付费。

<Network />

## 钱包里要认准哪一层名字

BNB Chain 是一组网络的名称，BNB Smart Chain 是其中一条具体链。它兼容许多以太坊工具，所以地址样式和钱包操作可能很熟悉。

对照[链 ID](../chain-id/zh.md)、代币合约地址和手续费资产，才能确定自己在查哪一份余额。只对照币种简称容易混淆。

## 怎样核对 BNB 智能链充值

平台可能支持某代币的以太坊版本，却没有接入 BNB 智能链版本。排查充值未入账时，先查提现所选网络，再确认该网络上的代币合约。相同的十六进制收款地址在两条链都可能有效，平台却只监听其中一条。

## Further reading

- [BNB Smart Chain overview](https://www.bnbchain.org/en/bnb-smart-chain)
- [BNB Smart Chain validator overview](https://docs.bnbchain.org/bnb-smart-chain/validator/overview/)
