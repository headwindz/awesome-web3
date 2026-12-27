---
term: "每秒交易数"
topic: "networks-scaling"
definition: "TPS 是把一段时间内的交易笔数除以秒数得到的吞吐量指标。比较不同网络时，要先看各自统计了哪些交易。"
---

一分钟记录 6,000 笔交易，平均就是每秒 100 笔。交易可能集中在几秒内处理完，因此这个均值很难说明某个用户等了多久。

<Throughput />

## 怎样公平比较两个数字

先确认分子里算了哪些[交易](../../wallets-transactions/transaction/zh.md)。一个统计可能包含失败请求或共识投票，另一个只统计成功的用户操作。

再看分母取峰值时段还是整天。用同一类操作、同一段时间对比，最后再单独比较从提交到确认的等待时间。

## 怎样按实际完成量比较吞吐

一条链每秒执行一百笔交易，每笔付给十个人。另一条链每秒执行五百笔单人付款。如果都成功，第一条链每秒能完成一千人次的付款。工资发放服务还要同时比较失败率和等待结算的时间。

## Further reading

- [Solana core concepts](https://solana.com/developers/docs/core)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
