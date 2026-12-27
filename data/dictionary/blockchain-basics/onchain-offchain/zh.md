---
term: "链上与链下"
topic: "blockchain-basics"
definition: "链上活动会写入区块链的公共记录。链下活动在其他地方进行，结果可以稍后再上链结算。"
aliases: ["Onchain","Offchain","On-chain","Off-chain"]
---

票务网站改昵称马上生效，转让门票却要签名。昵称存在网站自己的数据库里，门票归谁则由链上合约记录。

<GameView />

## 改错时该找谁

要改昵称，可以请网站更新数据库。要转让门票，通常得由当前持有人授权一笔[交易](../../wallets-transactions/transaction/zh.md)，等网络把结果写入合约。

识别边界有个实用办法。换一个应用查询同一合约，看哪些信息依然可以独立查到，哪些必须依赖原网站。

## 一笔结算如何对应多笔订单

平台在数据库里记下三笔金额为 8、12 和 15 的订单，扣掉 2 的服务费后在链上结算 33。链上能查到净付款。商家还得保留订单号、扣费记录和结算交易编号，才能解释发票合计为何是 35。

## Further reading

- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
