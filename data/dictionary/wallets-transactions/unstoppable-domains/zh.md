---
term: "Unstoppable Domains 域名"
topic: "wallets-transactions"
definition: "Unstoppable Domains 提供易读的域名，支持这项服务的钱包可以把域名解析为加密货币收款地址。"
---

同一个域名，在一个钱包里能用，另一个却不认。后者可能不支持这套域名系统，也可能不会查询相应币种的收款记录。

<Resolve />

## 一个名字能指向几个账户

同一个域名可以为不同资产配置不同的收款[地址](../address/zh.md)。钱包先识别域名系统，再为当前资产查询对应记录，最后才构造交易。

若收款人只填写了某一种币的记录，其他币种就可能解析失败。付款前应核对解析结果和收款人指定的网络。

## 改过收款记录后怎样追查旧付款

域名持有人周一更换收款地址。即使今天解析到新地址，周日那笔交易里记录的仍是旧地址。开票时一并保存解析结果、网络和交易编号，客服就能区分付款时地址尚未变更，还是钱包使用了过期记录。

## Further reading

- [Unstoppable Domains developer documentation](https://docs.unstoppabledomains.com/)
- [ENS resolution](https://docs.ens.domains/resolution/)
