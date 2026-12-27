---
term: "预言机"
topic: "smart-contracts"
definition: "预言机为链上应用提供本链无法直接获取的信息，例如市场价格或航班延误情况。"
---

航班延误两小时就赔付。链上有时间记录，却看不到机场到达屏。实际落地时间得由外部数据源传进来。

<Insurance />

## 外部数据怎样进入合约

数据服务先读取航班记录，再按约定把结果传到链上。赔付合约还要确认航班编号、日期和“到达”究竟指落地还是抵达登机口。

借贷协议计算[抵押品](../../defi/collateral/zh.md)价值也有类似问题。价格来自哪里、多久更新一次、暂停更新时如何处理，都会影响结果。

## 天气保险按哪个观测值赔付

某份保险约定降雨量不足十毫米就赔付。接入预言机时要明确气象站、时区、观测周期和缺测处理方式。测得零降雨与气象站没有上报应当对应不同状态，否则通信故障就可能触发赔付。

## Further reading

- [Ethereum oracles](https://ethereum.org/developers/docs/oracles/)
- [Consuming Chainlink Data Feeds](https://docs.chain.link/docs/consuming-data-feeds)
- [Chainlink feed configuration](https://docs.chain.link/data-feeds)
