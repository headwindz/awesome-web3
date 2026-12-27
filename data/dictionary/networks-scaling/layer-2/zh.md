---
term: "第二层网络"
topic: "networks-scaling"
definition: "二层网络在基础链外处理交易，依靠基础链执行结算，让更多用户分摊链上资源的成本。"
---

游戏在 Rollup 上记录了一百步棋，基础链上可能只看到一次批量提交。要找其中某一步，得去 Rollup 上查。

<BatchCost />

## 怎样把工作分给两层

以 [Rollup](../rollup/zh.md) 为例，二层先执行每一步，再把一批操作所需的数据和结果交给基础链。许多用户由此分摊提交成本。

游戏很快显示落子成功，基础链确认批次则可能更晚。看单步记录、核对最终结算和提回资产，各有对应的时间点。

## 执行量相近，费用为何不同

两次调用做相同的计算，其中一次附带很长的收款人名单。若 Rollup 单独收取数据发布费，即使执行开销估算接近，第二次调用也可能更贵。分析批量付款成本时，要同时比较同一时段的数据发布费和执行费。

## Further reading

- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
