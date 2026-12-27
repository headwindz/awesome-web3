---
term: "错误证明"
topic: "networks-scaling"
definition: "错误证明让挑战者指出 Rollup 提交的结果哪里违反了执行规则，供结算系统据此拒绝错误结果。"
aliases: ["Fraud Proof"]
---

两台电脑重放同一批交易，算出的余额不同。争议流程可以逐步缩小范围，找到结果首次分歧的那一步，方便单独核验。

<DisputeSteps />

## 如何把一批交易缩小到一步

例如双方都同意第 50 步余额是 8，却对第 51 步产生分歧。裁决程序就可以针对那一次操作，核对输入、规则和输出。

观察者要先拿到足够的交易数据才能重算，这也是[数据可用性](../data-availability/zh.md)重要的原因。提出异议还要赶在协议规定的期限内。

## 三轮怎样定位一个争议步骤

用八步执行过程举例。双方对第四步结束时的状态一致，对第六步有分歧，再查第五步又一致，于是争议缩小到从第五步到第六步的变化。裁决者可以用双方认可的起点、指令和输入核算结果。实际争议协议还会规定每轮回应的期限。

## Further reading

- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
