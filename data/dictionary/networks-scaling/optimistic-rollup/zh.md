---
term: "乐观 Rollup"
topic: "networks-scaling"
definition: "乐观 Rollup 把交易分批处理并提交结果。在争议期内无人成功提出挑战，结果就能按规则生效。"
aliases: ["Optimistic L2"]
---

批次提交的余额是 12，观察者重放交易却算出 10。挑战期给了观察者提出异议的时间，争议解决后才能确定采纳哪个结果。

<BatchCost />

## 先接受结果有什么条件

提交者先公布状态声明。独立观察者根据已发布的数据重新计算，如果结果有出入，就能按规则提交[错误证明](../fault-proof/zh.md)，由争议流程判断哪一步有误。

因此，协议要给观察者足够时间取得数据并作出反应。这也解释了为什么二层付款已显示成功，标准桥提款却可能还在等待。

## How it works

1. **二层执行**: 排序器安排交易顺序，节点按顺序计算结果。
2. **发布数据**: 提交者向基础链发布必要数据和状态声明。
3. **处理异议**: 观察者可以在挑战期内质疑错误结果。
4. **完成结算**: 争议解决并满足协议条件后，相应结果可用于提款。

## 提现还在等，为什么还能继续转账

用户在二层收到二十枚代币，下一个区块就花掉五枚。底层链仍允许提出挑战时，排序器已经能依据本地执行出的余额继续处理交易。走官方桥提现还要等相应状态声明获认可，所以两种操作的等待时间不同。

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
