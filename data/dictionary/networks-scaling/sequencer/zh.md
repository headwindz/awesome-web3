---
term: "排序器"
topic: "networks-scaling"
definition: "接收交易、为交易排序并将其打包成二层区块的 Rollup 组件。"
aliases: ["Rollup Sequencer"]
---

定序器可在图层1记录支持其块的数据之前提供初步确认。在OP Stack中，节点区分了由排序器提供的不安全区块与由Canonical Tills 1 数据支撑的区块和由最终确定的Doly 1 数据支撑的区块。设计细节和强制包容选项因卷铺盖而异。

定序器可以在基本链接受批次之前向用户快速反馈交易订单。如果它拖延或审查用户，会如何，取决于[汇总式扩容](../rollup/zh.md)的退让和强制包容规则。

## 订货进入Rollup

定序器接收交易，并在协议的限制范围内选择执行命令。它可以向用户快速表明交易将它变成一个拟议的序列。登记工作随后通过其解决程序公布数据或承诺。

## 断电了

定序中断的效果取决于用户能否通过替代路径提交，以及如何强制使用该路径。检查强制融入如何运作以及仍然可获得哪些信息。定序器收据是处理阶段的证据，可在更强有力的结算证据之前收到。

## 快速的承认意味着什么

当Rollup定序器接受您的交易时，应用程序可以在订购后很快显示结果。批量及其承诺可在以后达到第1层。承认有助于取得进展，其保证取决于卷卷关于确认、解决和退让的提交书的规则。

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack rollup node specification](https://specs.optimism.io/protocol/rollup-node.html)
