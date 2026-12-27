---
term: "抵押品"
topic: "defi"
definition: "抵押品是借款人用来担保债务的资产。价值跌到一定程度时，贷款方或协议可以卖出抵押品来偿债。"
---

假设借 100 要押价值 150 的资产。资产跌到 130 时，抵押物依然比欠款值钱，但原来多出的 50 已经缩到 30。

<LiquidationThreshold />

## 多留的价值有什么用

借款期间，抵押物可能跌价，利息也可能让欠款增加。协议会按当前价值计算[贷款价值比](../loan-to-value-ltv/zh.md)，判断缓冲还剩多少。

当风险超过约定界限，协议可能允许别人代偿部分债务并拿走相应抵押物。具体触发条件要看借款市场的规则。

## 能取回多少抵押物

抵押物价值 1000，欠款 600，清算阈值统一为 75%。抵押物剩到 800 时，贷款恰好压在清算线上。取走 200 就会耗尽缓冲。协议还可能有更严格的提取条件，等待执行期间产生的利息也会改变这条界线。

## Further reading

- [Aave borrowing](https://aave.com/help/borrowing/borrow-tokens)
- [Aave liquidation thresholds](https://aave.com/help/borrowing/liquidations)
