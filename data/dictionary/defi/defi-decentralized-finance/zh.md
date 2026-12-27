---
term: "去中心化金融"
topic: "defi"
definition: "去中心化金融（DeFi）用智能合约执行交易、借贷等金融业务。用户通过钱包和应用调用这些合约。"
---

两个借贷网站显示同一笔欠款，可能是因为它们读取了同一个合约。关掉任何一个网页，欠款都还记在那个合约里。

<LoanView />

## 谁在执行借贷规则

用户授权合约接收[抵押品](../collateral/zh.md)，合约根据价格和借款上限算出能借多少。后续还款也要让合约更新欠款记录。

同一笔贷款可以被不同网站读取。要辨认它们是不是同一个市场，先核对网络和合约地址，再看账户和资产。

## 一张存款凭证怎样串起两个应用

假设借贷市场给存款人发放可转让凭证，另一个应用允许用它抵押借款。退出时，用户可能要先在第二个应用还债、取回凭证，再到第一个市场赎回本金。这样一来，第一个市场有多少可用现金，就会影响两个应用的用户。

## Further reading

- [Ethereum DeFi overview](https://ethereum.org/defi/)
- [Aave lending mechanics](https://aave.com/help/borrowing/borrow-tokens)
