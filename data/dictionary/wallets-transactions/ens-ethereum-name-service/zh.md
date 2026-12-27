---
term: "以太坊域名服务"
topic: "wallets-transactions"
definition: "以太坊域名服务（ENS）把易读的名称关联到钱包地址等记录，应用可以据此查找收款地址。"
---

朋友修改了 ENS 名称指向的地址，旧回执上仍是原来的收款地址。今天重新解析名称，查到的是现在付款会去哪里。

<Resolve />

## 名称怎样变成收款地址

钱包先找到负责解释名称的解析器，再查询目标网络对应的[地址](../address/zh.md)记录。应用把解析出的地址写入交易，区块链按这个地址执行。

给长期联系人再次付款时，名称相同也可能查到新地址。遇到记录变化，先通过已知渠道确认对方确实更换了收款账户。

## 怎样核实名字和地址的对应关系

钱包从地址反查到一个候选名称后，还要用这个名称正向解析，把结果与原地址比较。若不一致，交易历史里应先显示原地址，等记录一致再展示名字。这样能避免仅凭单方面设置的反向记录误认付款对象。

## Further reading

- [ENS resolution](https://docs.ens.domains/resolution/)
- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
