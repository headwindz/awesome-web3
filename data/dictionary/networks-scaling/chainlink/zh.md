---
term: "Chainlink 预言机网络"
topic: "networks-scaling"
definition: "Chainlink 提供预言机服务，让合约获取外部数据或与其他网络通信。借贷应用可以用它的价格数据给抵押品估值。"
---

假设某个 Chainlink 数据源返回 123450000，精度为八位小数。应用除以一亿后才会显示 1.2345。直接把整数当价格，结果就差了一亿倍。

<FeedScale />

## 读一个报价需要哪些信息

Chainlink 的价格数据源通过[预言机](../../smart-contracts/oracle/zh.md)把外部观测汇总成链上可读取的值。使用方先确认报价方向，例如每枚资产值多少美元，再按精度换算。

还要看最近更新时间。即使小数点完全正确，旧报价也可能无法反映正在快速变化的市场。

## 怎样读懂一次报价

某喂价合约返回 245000000000，精度为八位，换算后是 2450 个计价单位。估算抵押物价值前，要确认交易对方向，再读 updatedAt。若市场在数据过期时暂停放款，过期时限也要与该数据源的更新节奏匹配。

## Further reading

- [Chainlink Data Feeds](https://docs.chain.link/data-feeds)
- [Consuming Chainlink Data Feeds](https://docs.chain.link/docs/consuming-data-feeds)
