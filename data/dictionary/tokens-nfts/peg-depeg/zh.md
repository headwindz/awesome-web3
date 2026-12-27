---
term: "锚定与脱锚"
topic: "tokens-nfts"
definition: "锚定是为资产设定相对某个参照物的目标比价，市价偏离目标时称为脱锚。"
aliases: ["Peg","Depeg","De-pegging"]
---

目标价是 1 美元，市价却是 0.97 美元。每枚相差 3 美分，低于目标 3%。图表能量出偏离幅度，原因还得另查。

<PegGap />

## 什么力量会把价格拉回来

假设符合条件的持有人可以按一美元[赎回](../redemption/zh.md)，买入价又只有 0.97 美元，那么每枚最多有三美分毛差价。买入需求可能推动价格靠近目标。

手续费、等待时间和额度都可能吃掉这点差价。如果赎回暂停，同一套推理就失去了关键前提。

## 赎回费用怎样影响价差

以 0.997 美元买入一千枚需要 997 美元。即使持有人有资格按面值赎回一千美元，若总费用为 5 美元，净到账只有 995 美元。表面上的 3 美元价差变成了 2 美元亏损。因此即使赎回正常，小额交易也可能偏离锚定价。

## Further reading

- [Ethereum.org introduction to stablecoins](https://ethereum.org/stablecoins/)
- [Circle USDC terms and redemption conditions](https://www.circle.com/legal/usdc-terms)
