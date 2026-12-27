---
term: "哈希率"
topic: "blockchain-basics"
definition: "算力衡量矿工每秒尝试多少次哈希计算，可以用来描述一台矿机、一个矿池或全网的挖矿规模。"
---

一名矿工把算力翻倍，其他矿工也都翻倍。虽然他每秒能多试一倍，自己占全网算力的比例却没变。

<MiningShare />

## 怎样读每秒尝试次数

在[工作量证明](../proof-of-work-pow/zh.md)网络里，每次尝试都有机会满足目标。比较矿工和全网的哈希率，可以估算他在大量轮次中找到区块的比例。

单轮结果有随机性。即使平均占十分之一，也可能连续多轮没有收获，或短时间内接连找到区块。

## 矿池一天能挖到多少块

若矿池稳定占全网算力的 2%，全网每挖出 144 块，它平均能挖到 2.88 块。某天只挖到一块也很正常。排查矿机掉线时，要结合多个时段的产出和实际提交的工作量来判断。

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
