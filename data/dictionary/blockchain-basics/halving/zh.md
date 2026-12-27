---
term: "减半"
topic: "blockchain-basics"
definition: "比特币每产生 21 万个区块，区块补贴就减半一次。矿工仍可收取交易手续费。"
---

比特币第 839,999 个区块最多能新发行 6.25 BTC。到了第 840,000 个区块，上限就变成 3.125 BTC。这是 2024 年 4 月发生的第四次减半。

<BlockSubsidy />

## 谁来执行减半规则

矿工在区块的第一笔交易里写明领取多少奖励。全节点根据[区块高度](../block-height/zh.md)算出允许领取的补贴，再加上这个区块里各笔交易的手续费。哪怕工作量证明有效，只要多领，节点就会拒绝整个区块。

每隔 21 万个区块就会减半一次。高度可以提前算出来，每个区块要等多久却不固定，所以日期只能估算。

## 为什么矿工总收入没有减半

假设前后两个区块的手续费都是 0.75 BTC，矿工最多能领取的金额就从 7 BTC 降到 3.875 BTC，降幅约为 44.6%。只有新增发行的部分减半，用户钱包里已有的比特币数量不受影响。

## 跨过减半高度怎样统计发行量

比特币在高度 839999 和 840000 的区块补贴上限分别为 6.25 和 3.125 BTC。两块最多合计新增 9.375 BTC。统计发行量时若直接累加两笔 coinbase 交易的输出而不扣手续费，就会把用户原有的比特币也算成新发行。

## Further reading

- [Bitcoin Core block subsidy implementation](https://github.com/bitcoin/bitcoin/blob/master/src/validation.cpp)
- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin halving history by block height](https://bitcoin.org/en/halving)
- [Bitcoin block validation and coinbase rewards](https://developer.bitcoin.org/devguide/block_chain.html)
