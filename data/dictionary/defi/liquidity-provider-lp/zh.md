---
term: "流动性提供者"
topic: "defi"
definition: "流动性提供者（LP）把资产存进交易池，分取交易手续费。池内的兑换会改变 LP 最终能取回的资产比例。"
---

假设你占普通资金池的一成，池里有 50 枚 A 和 64 枚 B。按比例退出能拿到 5 枚 A 和 6.4 枚 B，即使当初存入的比例不同。

<PoolReturns />

## 份额为什么会换成不同的币

交易者从[流动性池](../liquidity-pool/zh.md)取走一种资产时会补进另一种。你的份额占比可以不变，每份代表的资产组合却一直在动。

核算收益时，把退出时拿到的资产和费用按同一时点的价格折算，再与当初那批币一直留在钱包里的价值比较。

## 跨过区间边界后手续费怎么算

假设某仓位占活跃流动性的 10%，这段时间产生了 30 美元可分配手续费。随后价格越过仓位边界，池子又收了 70 美元。尽管总额为 100 美元，该仓位只分到 3 美元。估算时要分段看当时有哪些仓位参与成交。

## Further reading

- [Uniswap on liquidity provision](https://blog.uniswap.org/how-liquidity-provision-in-defi-works)
- [Uniswap liquidity provision risks](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
