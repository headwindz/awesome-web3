---
term: "外部拥有账户"
topic: "wallets-transactions"
definition: "外部账户（EOA）是由私钥控制的以太坊账户，可以主动发起交易，也能把执行逻辑委托给代码。"
aliases: ["EOA"]
---

手机里的钱包应用消失了。如果能在兼容软件中恢复同一把签名密钥，以太坊账户的地址、余额和交易计数都还在。

<Verify />

## 账户和应用分别在哪里

普通外部账户以[私钥](../private-key/zh.md)签名授权。账户余额和交易序号保存在网络状态里，应用负责展示数据、构造请求和管理签名。

同一个账户可以从不同应用使用。卸载应用不会删除链上记录，但如果签名凭证和备份都丢了，余额依然可见却可能无法动用。

## 账户委托执行代码后会怎样

按 EIP-7702，外部账户可以签署授权，让账户中的委托标记指向一份实现代码。此后调用该账户时，代码可以在该账户的上下文中执行。钱包检查权限时，应把当前委托目标与代币额度分开展示，两者授权的操作范围不同。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [EIP-7702 EOA code delegation specification](https://eips.ethereum.org/EIPS/eip-7702)
