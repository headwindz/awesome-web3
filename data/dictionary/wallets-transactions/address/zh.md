---
term: "地址"
topic: "wallets-transactions"
definition: "地址标识特定网络上的目标，钱包用它向收款方转账或调用合约。"
---

朋友两次发来同一个地址，一次收以太坊主网转账，一次收 Rollup 转账。地址告诉你在链上查哪里，网络名称才说明该查哪本账。

<Network />

## 知道地址能做什么

公开地址可以用来指定收款方，也可以作为查询余额的索引。要动用地址里的资产，还需要符合账户规则的授权，例如有效的[数字签名](../digital-signature/zh.md)。

收款时最好同时写明网络、资产和地址。核对代币还要看合约地址，避免把同名资产当成同一笔货款。

## 哪一个地址才是代币收款人

直接转 ERC-20 代币时，交易的目标地址通常是代币合约，实际收款地址写在调用参数里。对账工具还应核对指定合约发出的 Transfer 事件。若只存外层目标地址，每张账单都会被错误地记到代币合约名下。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
- [ERC-20 transfer parameters](https://eips.ethereum.org/EIPS/eip-20)
