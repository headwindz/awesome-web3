---
term: "最大可提取价值"
topic: "security"
definition: "最大可提取价值（MEV）指通过选择区块收录哪些交易、怎样排序，在常规出块奖励和手续费之外还能获得的价值。"
---

两个市场短暂出现价差，只有第一笔交易能拿到完整差价。即使交易代码完全一样，排在第一位也有额外价值。

<TransactionOrder />

## 一个位置为什么有价值

区块能放哪些交易、按什么次序执行，会影响谁先拿到套利机会。参与排序的人和寻找机会的人可能通过竞价分享这部分价值。

不同机会对用户的影响不同。跨市场套利可能缩小价差，[夹子攻击](../sandwich-attack/zh.md)却会让夹在中间的人以更差价格成交。

## 套利差价最后归谁

一笔交易利用价差获得 12 个单位的毛收入，搜索者支付 2 的交易费用和 7 的打包费用后只剩 3。打包费用还可能由参与构建区块的各方分配。若看板把全部价差当成搜索者利润，就会高估 9 个单位。

## Further reading

- [Ethereum guide to maximal extractable value](https://ethereum.org/developers/docs/mev/)
- [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview)
