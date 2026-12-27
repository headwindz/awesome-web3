---
term: "内存池"
topic: "wallets-transactions"
definition: "内存池是节点在本地保存的待处理交易集合。出块前，各节点看到的交易可能不同。"
---

一个浏览器查到付款待处理，另一个却说查无此笔。它们可能在问不同节点，交易先到了其中一个节点的等待区。

<NextNonce />

## 等待区为什么各不相同

节点会检查交易格式、费用和账户状态，再按本地规则保存或转发。各节点的连接和容量不同，能看到的待处理集合也不同。

付款进入[区块](../../blockchain-basics/block/zh.md)后，才有本次打包的位置和执行结果。某个节点不再显示待处理记录，也可能只是它清除了缓存。

## 待处理记录消失后查什么

某个节点可能从本地队列移除低费交易，另一个节点却仍然保留。一次查询无结果无法证明交易已取消。排查以太坊付款时，可以查看发送方已确认的交易序号，再查是否有同序号的交易已上链，判断原请求是否仍有执行机会。

## Further reading

- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
- [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview)
