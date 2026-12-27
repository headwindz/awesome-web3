---
term: "工作量证明"
topic: "blockchain-basics"
definition: "工作量证明要求出块者提交能体现计算投入的结果。比特币节点根据累计工作量在有效分支中选择主链。"
---

矿工可能试过数百万次才找到符合要求的区块。节点核验成功的那次结果时，可以跳过此前所有失败的尝试，因此独立核验的成本低得多。

<MiningShare />

## 怎样核对投入的工作

节点计算候选区块头的哈希，看数值是否低于规定目标。目标越小，平均需要的尝试次数就越多。[哈希率](../hash-rate/zh.md)描述每秒能试多少次。

比特币节点先排除无效区块，再比较有效分支的累计工作量。仅仅堆出更多区块，并不能让违规付款生效。

## 跨难度周期怎样比较分支

从最后一个共同区块算起，假设一条分支新增三块，每块计两个工作量单位，另一条新增四块，每块计一个单位。在两条历史都有效的前提下，比特币节点会选择累计六个单位的分支。浏览器里可以查找 chainwork 字段来比较累计工作量。

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
