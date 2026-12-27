---
term: "最终性"
topic: "blockchain-basics"
definition: "最终性回答的是，假设网络的安全条件成立，收款人什么时候可以把一笔交易视为已经结算。"
---

交易所已经在最新区块里看到了充值，为什么还没入账？它还要判断，网络最终认可的那条链有没有可能把这笔充值排除在外。

<ConfirmationCount />

## 付款何时算数

比特币的[确认数](../../wallets-transactions/confirmations/zh.md)越多，替换付款所在历史通常就越困难。商家根据愿意承担的风险决定等多久。

以太坊还有明确的最终确定状态。验证者对检查点投票，达到协议规定的条件后，节点便把相应历史视为已确定。

## 为什么到账后还要等才能提现

跨链桥看到源链存款事件就能显示待到账。放款前还可以要求已最终确定的检查点包含这段存款历史。如果投票进度停滞，即使新区块不断出现，提现仍要等。查看最终确定的检查点就能判断延迟发生在哪一步。

## Further reading

- [Bitcoin payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
