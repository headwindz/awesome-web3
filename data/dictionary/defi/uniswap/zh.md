---
term: "Uniswap 交易协议"
topic: "defi"
definition: "Uniswap 是一组去中心化交易协议。用户可以在池中兑换代币，也可以提供交易所需的资产赚取手续费。"
---

在 Uniswap v3，同一对代币可以有费率不同的池子。路由器要估算哪边到账更多，还得看当前价格附近各有多少流动性。

<PoolDepth />

## 为什么低费率路径未必划算

流动性提供者可以在 v3 里选择报价区间。只有覆盖当前价格的仓位参与这一段交易，换得越多，就越可能用到别的区间。

比较相同输入量的最终报价时，要同时看手续费和[价格影响](../price-impact/zh.md)。小额试算最优的池子，换成大额后可能排到后面。

## 费率更低为何反而换得更少

同一笔输入，在费率低但深度不足的池里，扣费后可能只能换到 995 枚。费率较高的深池反而能给 998 枚。比较时要取同一区块的最终报价。若报价已经扣过池内手续费，就无须再扣一次。

## Further reading

- [Uniswap protocol documentation](https://developers.uniswap.org/docs)
- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
