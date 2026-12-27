---
term: "排序器"
topic: "networks-scaling"
definition: "排序器负责安排 Rollup 交易的先后顺序，能让用户在正式结算前先看到执行结果。"
aliases: ["Rollup Sequencer"]
---

两个人都要 A1 座。排序器先排好两笔请求的顺序，票务合约再按这个顺序执行售票规则，决定谁能买到。

<TransactionOrder />

## 排序器能决定什么

[Rollup](../rollup/zh.md) 的排序器接收交易，决定处理次序并组织批次。对热门门票或限量商品来说，早一个位置就可能改变购买结果。

排序器给出的快速回执只说明当前处理进展。批次何时发布，结果怎样最终确认，要看这套 Rollup 的结算流程。

## 两人同时买最后一张票

两位买家都从同一个初始状态模拟购票，结果都显示成功。排序器把其中一笔排在前面，执行后库存归零，后一笔就无法通过库存检查。售票应用应等实际执行结果出来，再向买家发送出票通知。

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack rollup node specification](https://specs.optimism.io/protocol/rollup-node.html)
