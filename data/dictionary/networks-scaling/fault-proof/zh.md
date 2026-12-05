---
term: "错误证明"
topic: "networks-scaling"
definition: "允许参与者对错误的 Rollup 状态或执行声明提出质疑的证明机制。"
aliases: ["Fraud Proof"]
---

乐观的卷案接受需经过争议程序的索赔。OP Stack的争议游戏可以将分歧缩小到与协议规则对照的某一步骤。一项成功的质疑使有争议的索赔无法根据适用规则支持和解。

校验者可以重建有争议的执行 以表明公布的结果 违反了卷铺盖的规则。过失证明要求有一个质疑机制，并获得足够基本的[数据可用性](../data-availability/zh.md),以确定过失。

## 有什么争议

一个防故障系统让参与者质疑关于延期执行的主张。设计可以缩小分歧，直到和解制度能够裁定有关步骤。适用的合同界定了谁可以参与、他们需要哪些证据以及他们何时必须采取行动。

## 正确的操作取决于

质疑者需要正确的数据和及时提交证据的途径。验证系统的存在是设计的一部分。可用性、许可和争议最后期限决定如何保护现场部署。

## 如何检查有争议的结果

假设一个卷号标出一个声称的状态 与核查者从已公布的批量中 计算的结果不相符。在允许的时期内，质疑者可以提出争议。防错系统根据自己的规则解决有争议的计算问题，根据结果接受已公布的索赔。

## Further reading

- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
