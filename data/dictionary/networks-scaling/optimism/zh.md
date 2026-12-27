---
term: "Optimism 二层网络"
topic: "networks-scaling"
definition: "Optimism 是以太坊扩容生态，既包括 OP 主网，也包括用于搭建同类链的 OP Stack 软件。"
---

交易者在 OP 主网上很快看到了确认。通过标准桥提回资产还要另等一段时间，因为相关结果也得在以太坊上获得认可。

<BatchCost />

## 为什么提款比付款慢

OP Mainnet 采用[乐观 Rollup](../optimistic-rollup/zh.md)。二层可以先给出执行结果，提交给以太坊的状态声明则需要留出时间接受核验和争议。

提款经过的阶段可能包括发起、证明和最终执行。判断还在等哪一步，要查提款消息本身，而非只看最初的二层交易。

## 怎样定位 OP 主网提现进度

标准提现先在二层发起交易。相应状态声明可用后，需要有人在以太坊提交提现证明。等待期和争议处理条件满足后，才能执行最终放款。分别记录以太坊上的证明交易和放款交易，就能区分尚未提交证明和已经可以领取的情况。

## Further reading

- [OP Stack specification](https://specs.optimism.io/protocol/overview.html)
- [OP Stack withdrawal specification](https://specs.optimism.io/protocol/withdrawals.html)
