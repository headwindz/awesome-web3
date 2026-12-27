---
term: "确认数"
topic: "wallets-transactions"
definition: "确认数表示交易在公认链上埋得有多深。比特币从收录交易的区块算起，之后每增加一个区块就多一次确认。"
aliases: ["Confirmation"]
---

店家要求三次确认。比特币付款首次打包后，只要同一分支再增加两块就达到要求，因为第一块已经算了一次。

<ConfirmationCount />

## 为什么不同商家等的时间不同

交易刚被打包时，附近的区块仍可能被另一条分支替代。后续区块增加，替换这段历史需要的累计工作量随之增加。商家会根据订单情况设置等待要求。

例如付款在第 800 块，看到第 802 块就有三次确认。其他网络还可能单独标记[最终性](../../blockchain-basics/finality/zh.md)，查账时要认清服务采用哪种标准。

## 确认数怎样换算成等待时间

商家要求六次比特币确认。付款已有一次确认后，还需等五块。按平均十分钟一个区块估算，还要约五十分钟。实际出块间隔有波动，收银页面可以同时显示剩余确认数和预计时间，并在链头变化时更新。

## Further reading

- [Bitcoin developer guide to payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
