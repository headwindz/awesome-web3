---
term: "自动做市商"
topic: "defi"
definition: "自动做市商（AMM）按公式为资金池里的资产报价。每笔兑换都会改变池内余额，进而影响下一笔报价。"
---

假想池里有 10 个苹果和 100 枚代币，两者乘积固定为 1,000。忽略手续费，拿走两个苹果后还剩八个，池里就得有 125 枚代币。所以这两个苹果合计要付 25 枚。

<PoolDepth />

## 为什么第二个苹果更贵

在这个[流动性池](../liquidity-pool/zh.md)里，只拿一个苹果时需要把代币补到约 111.11 枚，第一个苹果约花 11.11 枚。两个合计 25 枚，第二个就要约 13.89 枚。

苹果越少，再拿走一个需要补进的代币就越多。实际协议还可能收取手续费，或只在特定价格范围内提供流动性。

## How it works

1. **读取储备**: 池里有 10 个苹果和 100 枚代币。
2. **计算报价**: 取走两个苹果后，代币储备要达到 1,000 ÷ 8 = 125 枚。
3. **完成兑换**: 买家付入 25 枚代币，取走两个苹果。

## 起始价格相同，成交价为何不同

把池子放大到一百个苹果和一千枚代币，初始比例仍是每个苹果十枚代币。买走两个后，用十万除以 98，再减去池里原有的一千枚，只需付约 20.41 枚。忽略费用，路由选择大池子就能省约 4.59 枚。

## Further reading

- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
