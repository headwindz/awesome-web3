---
term: "数据块（Blob）"
topic: "networks-scaling"
definition: "附加在特定类型以太坊交易中的临时数据负载，常用于发布 Rollup 数据。"
aliases: ["Blob","EIP-4844"]
---

以太坊的共识层散发了Blob 数据，并根据协议规则将其保留一段时间。以太坊 执行可以指通过承诺产生的哈希。Blob燃料与交易执行燃料分开计量和定价。

以太坊 blobs让[汇总式扩容](../rollup/zh.md)通过不同的收费市场以更廉价的方式出版批量产品。为检索浮标数据提供协议支持是有时间限制的，因此以后需要历史批量的应用程序依赖档案服务或它们自己的副本。

## Rollup批次的数据空间

以太坊 blob交易可包含协议可见的承诺数据。卷轴使用这个空间发布批量数据，而不将全部有效载荷输入普通执行调用数据。合同可以使用现有的承诺接口，而网络则以不同方式处理空壳内容。

## 留存额和定价

Blobs有自己的收费机制和有限的协议保留窗口。需要老数据的服务可能需要单独存档。在解释Rollup费时，将执行费用与向以太坊公布数据的费用区分开来。

## 为什么卷起在布洛布上公布数据

卷土重来将许多交易分解成一个紧凑的有效载荷。它可以将有效载荷放入浮筒中，并承诺参考这些数据。以太坊提供有限的协议窗口，因此一个需要历史的节点可以在以后从档案服务中获取。

## Further reading

- [EIP-4844 blob transaction specification](https://eips.ethereum.org/EIPS/eip-4844)
- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
