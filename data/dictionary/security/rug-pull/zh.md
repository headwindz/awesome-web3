---
term: "卷款跑路"
topic: "security"
definition: "卷款跑路指项目内部人员利用手中的控制权攫取参与者的资金，例如突然撤走交易池里的流动性。"
---

交易池被抽空，钱包仍显示一百万枚代币。余额记录的是数量。池子里的资产没了，过去的报价也就未必还能成交。

<SaleDepth />

## 项目方能抽走什么

有的项目方控制交易池的大部分份额，有的还握有增发或修改交易规则的权限。风险取决于这些权限能改变哪些资产和退出条件。

查看[智能合约审计](../smart-contract-audit/zh.md)时，要确认它覆盖了当前版本和权限设置。价格暴跌本身并不能证明有人卷款，还要看资金实际去了哪里。

## 锁仓到底覆盖了多少流动性

项目方把自己一百份池子份额中的八十份锁住，同池另一位提供者还持有九百份未锁定份额。宣传中的 80% 换成全池口径就只有 8%。要判断还有多少流动性可以撤出，应核对池地址、总份额、受益人和解锁日期。

## Further reading

- [CFTC guide to digital asset fraud](https://www.cftc.gov/LearnAndProtect/digitalassetfrauds)
- [Ethereum wallet security and scam prevention](https://ethereum.org/security/)
- [Coinbase on forms of rug pulls](https://www.coinbase.com/learn/tips-and-tutorials/what-is-a-rug-pull-and-how-to-avoid-it)
