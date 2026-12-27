---
term: "第一层网络"
topic: "networks-scaling"
definition: "一层网络按自己的共识规则完成交易结算，其他系统可以利用它提供的结算保障。"
---

付款应用下线了。如果转账直接在基础链上结算，换个客户端读这条链的历史，仍能找回付款记录。

<WalletView />

## 基础链负责哪些决定

第一层网络运行自己的共识规则，决定哪些区块和交易有效。节点按这些规则重建账本，应用可以在上面读取和更新状态。

使用[第二层网络](../layer-2/zh.md)时，一部分工作移到链外或另一套执行系统。要理解保障来自哪里，得看哪些结果最终交回基础链核验。

## 共享结算怎样分摊费用

某 Rollup 为六百笔转账向底层网络支付 0.03 ETH 数据发布费。平均分摊，每笔是 0.00005 ETH。实际分配可能取决于各笔新增的数据量。二层还要维持执行设施，所以底层支出只能解释用户账单的一部分。

## Further reading

- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
