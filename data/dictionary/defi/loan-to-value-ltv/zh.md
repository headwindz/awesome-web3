---
term: "贷款价值比"
topic: "defi"
definition: "贷款价值比（LTV）等于未偿债务除以抵押品价值。贷款方设定的最高比例决定了借款额度。"
aliases: ["LTV"]
---

押 100 借 60，贷款价值比是 60%。抵押物跌到 80，同一笔借款的比例就升到 75%。变化的只有分母。

<LiquidationThreshold />

## 借款上限和危险线

假如市场允许最多借到抵押价值的 75%，以价值 80 的资产担保 60 的债务，就没有新增借款空间了。

何时触发[清算](../liquidation/zh.md)还要看另一条阈值。如果这条线定在 80%，借满额度时仍有一段缓冲。

## 同一笔借款的两道界线

市场把最高借款成数设为 70%，清算阈值设为 80%。价值 1000 的抵押物借满 700 后，若抵押物跌到 875，负债率就达到 80%。两个比率相差十个百分点，对应的抵押物跌幅却是 12.5%。

## Further reading

- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
