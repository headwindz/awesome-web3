---
term: "流动性池"
topic: "defi"
definition: "流动性池用智能合约集中保管资产，交易者按池子的定价规则与池中储备兑换。"
---

池子里原有 40 枚 A 和 80 枚 B。有人放入 10 枚 A，换走 16 枚 B，池里就剩 50 枚 A 和 64 枚 B。一次兑换同时改变了两边的库存。

<PoolDepth />

## 池子怎样算出能换多少

在这个忽略手续费的[自动做市商](../amm-automated-market-maker/zh.md)例子里，两种储备的乘积保持 3,200。放入 A 后，用 3,200 除以 50，就得到必须留下的 64 枚 B。

原有 80 枚减去 64 枚，就是能拿走的 16 枚。下一位交易者要从新库存开始计算。

## 交易后赎回能拿到什么

某人在一个简单的全区间池子里占 5%，池中有 200 枚 A 和 800 枚 B，此时退出可得 10 枚 A 和 40 枚 B。若交易先把储备改为 160 和 1000，同样的份额只能换回 8 枚 A 和 50 枚 B。整个过程持有比例都没变。

## Further reading

- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
- [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
