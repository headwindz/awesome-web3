---
term: "清算"
topic: "defi"
definition: "当借款仓位触及协议规定的风险线时，清算机制允许用抵押品偿还债务。"
aliases: ["Lending Liquidation"]
---

假设某人欠 90，清算人代还 30，按 5% 奖励规则拿走价值 31.5 的抵押物。借款人还欠 60，剩下的抵押物也少了一部分。

<LiquidationThreshold />

## 谁还了钱，谁拿走抵押物

在采用[健康因子](../health-factor/zh.md)的协议中，仓位跌破规定界限后，清算人可以按规则代为还款。额外拿到的抵押价值为参与这项操作提供激励。

例子里多出的 1.5 来自借款人的抵押物。实际能代还多少、奖励多少，以及清算后还剩多少债务，都由具体市场决定。

## How it works

1. **检查仓位**: 协议按最新价格和债务计算仓位风险。
2. **触发清算**: 风险超过规定界限后，清算人可以参与。
3. **代还部分债务**: 清算人偿还 30，获得价值 31.5 的抵押物。

## 清算奖励从哪里扣

假设清算人代还 100 的债务，换走价值 105 的抵押物。忽略协议费用，借款人的资产减少 105，负债减少 100，净资产就少了 5。清算人还要承担执行费用，以及卖出抵押物之前的价格波动。

## Further reading

- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
