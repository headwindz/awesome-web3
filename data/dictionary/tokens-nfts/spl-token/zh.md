---
term: "SPL 代币"
topic: "tokens-nfts"
definition: "SPL 代币由 Solana 的代币程序管理。铸币账户标识资产，代币账户记录余额。"
---

一个 Solana 钱包在两个账户里持有同一种代币。账户地址不同，却指向同一个铸币账户。把两处余额相加，才是钱包持有的该币总量。

<Accounts />

## 三个账户各管什么

铸币账户记录精度、供应量等信息，代币账户记录某个持有人的数量，代币程序则是执行转账规则的 [Solana 程序](../../smart-contracts/solana-program/zh.md)。

两个资产可以使用相同简称。对账时先按铸币账户分组，再把同一持有人控制的相应代币账户余额加起来。

## 怎样汇总导出的账户明细

假设指向铸币账户 A 的两条余额分别是 125 和 75 个最小单位，另有一条指向 B 的余额是 200。若 A 设置两位小数，合计就是 2 枚 A。即便 B 的简称相同，也要单独列出，再用 B 自己的精度换算。

## 怎样查全钱包里的同一种代币

一个 Solana 钱包可以控制同一铸币地址下的多个代币账户。关联代币账户里有三十枚，另一个账户里还有十二枚。统计时应按所有者查询，再按铸币地址和代币程序筛选，统一精度后相加得到四十二枚。冻结部分要另行标记。

## Further reading

- [Solana token documentation](https://solana.com/docs/tokens)
- [Solana Token Extensions](https://solana.com/docs/tokens/extensions)
