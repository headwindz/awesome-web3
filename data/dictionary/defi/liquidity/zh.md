---
term: "流动性"
topic: "defi"
definition: "流动性衡量按接近当前价格能买卖多少资产。市场越薄，大额订单越容易推动价格变化。"
---

有人愿按 10 美元买 5 枚，另有人愿按 8 美元买 50 枚。马上卖 10 枚只能收到 90 美元，因为最高报价只够成交一半。

<PoolDepth />

## 把十枚拆开算

前五枚共卖 50 美元，后五枚只能卖 40 美元。平均每枚成交 9 美元，低于屏幕最上方显示的 10 美元。

在[流动性池](../liquidity-pool/zh.md)里也能做类似比较。固定同一时刻，分别查询小额和大额订单的平均报价，就能看出市场承接能力。

## 大额卖出怎样比较买盘

市场 A 愿以 10 美元买第一枚，后九枚只出 8 美元。市场 B 对十枚都出 9 美元。忽略费用，卖十枚在 A 得 82 美元，在 B 得 90 美元。商家要把整笔货款兑换出去，比较实际可成交总额更有用。

## Further reading

- [Uniswap swaps and price impact](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps#price-impact)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
