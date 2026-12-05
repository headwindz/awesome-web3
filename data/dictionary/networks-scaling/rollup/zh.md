---
term: "汇总式扩容"
topic: "networks-scaling"
definition: "在结算层之外执行交易，再向结算层批量发布数据和密码学承诺的扩容系统。"
---

在基地网络之外进行分批执行，并公布重建结果所需的数据。乐观的设计允许对已公布的索赔提出质疑，而有效性的设计则为每个被接受的国家更新提供证据。

Rollup操作员根据Rollup设计对交易进行分批，并将数据或承诺贴上基链。[乐观 Rollup](../optimistic-rollup/zh.md)是一个挑战过程，而[零知识 Rollup](../zk-rollup-validity-rollup/zh.md)证明更新正确。

## 压缩基本链需要做什么

Rollup执行许多用户交易，并向基准链提交批次或承诺。核查可使用质疑程序或有效性证明。其目的是在许多业务中分担基数费用，同时依靠安置层提供具体担保。

## 在延期付款的生命周期之后

测序器可以提前收到批量数据、国家索赔和基数结算可在不同时间进行。读取Rollup状态标签 作为这些阶段的证据。撤离准备程度取决于桥梁如何界定可接受的要求。

## 分批分担费用

假设数百次转移是在不同的层次执行的。卷卷压缩了有关数据，并通过安置设计公布批次。许多用户分担出版费用，而证据或争议则使基本链能够对声称的结果执行规则。

## Further reading

- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
