---
term: "价格影响"
topic: "defi"
definition: "价格影响指你自己的交易消耗市场流动性后，给成交价格带来的变化。"
---

同一时刻，买一枚报价 10 美元，买十枚平均每枚要 10.30 美元。假设已排除手续费，这多出的 3% 就来自订单规模本身。

<PoolDepth />

## 一笔订单怎样改变自己的价格

在[流动性池](../liquidity-pool/zh.md)里买入，会让目标资产逐渐变少。后面买到的部分更贵，整笔订单的平均单价也就上升。

十枚实际报价共 103 美元，按最初单价估算只有 100 美元。这个差距在提交前的报价里就能看到，等待成交时还可能出现新的偏差。

## 拆单能减少价格冲击吗

在无手续费的恒定乘积池里，若没有其他人交易，连续两次各买走五枚与一次买走十枚，最终储备相同。第二单接着第一单成交后的价格走。若分到两个独立池子，第二个池子的储备还没变，结果就可能不同。

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap v2 pricing mechanics](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
