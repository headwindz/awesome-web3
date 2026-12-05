---
term: "确认数"
topic: "wallets-transactions"
definition: "区块浏览器上显示交易所在区块在当前链中深度的计数。"
aliases: ["Confirmation"]
---

在比特币，包含一项交易确认。之后在同一树枝上每个区块增加一个。有些服务在计入存款之前需要最低限度的计数。重组可以降低计数或完全取消交易。终局规则和探险者公约因网络而异。

## 从包含区块中计数

第800项中出现一笔付款，该分行目前的小费为805。计数包含区块可提供六份确认书。包容区提供了一个，五个继承者各增加了一个。如果一个竞争的分支取代了该块，则数字可以改变，可能需要再次列入原始交易。

## 将计数应用到付款策略

汇兑可以等待额外的确认，然后才计入收到的付款，因为其风险取决于付款是否保留在历史中。不同的链提供不同的结算证据。获取证明网络可以将检查站标记为[最终性](../../blockchain-basics/finality/zh.md), 与简单的计数无关，所以要验证钱包或兑换合约使用的信号。

## Further reading

- [Bitcoin developer guide to payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
