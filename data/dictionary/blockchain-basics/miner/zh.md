---
term: "矿工"
topic: "blockchain-basics"
definition: "矿工提供算力，寻找符合工作量证明要求的结果。区块被网络接受后，矿工可获得区块补贴和交易手续费。"
---

一名矿工可以不把你的付款打包进自己的区块。只要交易仍然有效，下一名矿工就有机会把它打包进去。赢下这一轮，只决定这一块能放什么。

<MiningShare />

## 打包和验收由谁负责

矿工选择交易，组装候选区块，再反复计算，直到找到满足难度要求的结果。其他[节点](../node/zh.md)收到后仍会逐条核对。

如果矿工擅自多领补贴，诚实全节点会拒绝这块，前面花掉的算力也换不来这笔收入。

## 矿工怎样安排有依赖的交易

一笔付款花掉了另一笔未确认购物交易的找零。矿工可以把两笔交易放进同一个比特币区块，但购物交易必须排在前面。若后一笔手续费较高，两笔合起来就可能值得打包。只按每笔各自的费率排序会忽略这种依赖。

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
