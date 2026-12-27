---
term: "市值"
topic: "tokens-nfts"
definition: "市值等于代币当前单价乘以流通数量，表示按这个价格给全部流通代币估出的总价值。"
---

流通量为一百万枚，一笔小额成交把报价从 2 美元推到 3 美元。市值增加了一百万美元，买家实际花的钱却可能少得多。

<MarketCap />

## 为什么市值增加不等于资金流入

市值用最近的参考价给全部流通单位重新估值。只要参考价变化，即使绝大多数持有人都没交易，乘出来的总额也会变化。

要估算一次大额卖出能换回多少钱，还得看[流动性](../../defi/liquidity/zh.md)。若买盘不足，越往后成交的单价可能越低。

## 市值增长有多少来自解锁

一千万枚流通币按每枚 2 美元算，市值两千万美元。解锁后若流通量增至一千两百万枚，价格跌至 1.8 美元，市值仍增至两千一百六十万美元。币价跌了 10%，流通市值却涨了 8%。还要确认数据平台确实把解锁部分计入流通。

## Further reading

- [CoinMarketCap market capitalization methodology](https://coinmarketcap.com/faq/)
- [DefiLlama data definitions](https://docs.llama.fi/analysts/data-definitions)
- [ERC-20 total supply](https://eips.ethereum.org/EIPS/eip-20#totalsupply)
