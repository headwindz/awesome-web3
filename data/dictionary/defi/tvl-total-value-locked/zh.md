---
term: "总锁仓价值"
topic: "defi"
definition: "总锁仓价值（TVL）按市价汇总统计范围内存入协议的资产。即使没人存取，价格波动也会改变这个数字。"
---

金库有 20 枚币，每枚 5 美元。取走 10 枚的同时，单价涨到 10 美元。虽然币少了一半，锁仓总额依然显示 100 美元。

<VaultValue />

## 怎样分辨资金流入和涨价

先把[流动性池](../liquidity-pool/zh.md)里每种资产的数量乘以当时单价，再把结果相加。余额和价格都能单独改变总额。

想观察存取款，可以把前后两天的余额都按第一天价格重算。跨协议相加时，还要留意同一笔资产是否通过存款凭证重复计入。

## 一份本金如何被统计两次

金库把 100 美元存入借贷协议，拿到等值凭证。把金库的凭证和借贷协议的底层资产相加，一笔外部存款就变成了 200 美元。统计整个生态的锁仓量时，要说明是否剔除了这种已计入其他协议的资产凭证。

## Further reading

- [DefiLlama TVL inclusion rules](https://docs.llama.fi/list-your-project/what-to-include-as-tvl)
- [DefiLlama data definitions](https://docs.llama.fi/analysts/data-definitions)
