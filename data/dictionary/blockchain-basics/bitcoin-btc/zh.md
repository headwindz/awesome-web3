---
term: "比特币"
topic: "blockchain-basics"
definition: "比特币是任何人都能核对账本的支付网络。用户可以直接转账，使用的货币也叫比特币（BTC）。"
aliases: ["BTC"]
---

一本书卖 10 万聪。钱包花掉一笔 12 万聪的输出，付给书店 10 万聪，扣掉 500 聪手续费，剩下 19,500 聪找回给你。为什么要把整笔都花掉？

<ChangeOutput />

## 钱包为什么要找零

比特币把每笔可用的钱记成一份[未花费交易输出](../../wallets-transactions/unspent-transaction-output-utxo/zh.md)。花费时要整份引用，再把金额分配给新的输出。收款和找零合计 119,500 聪，与输入相差的 500 聪就是手续费。

书店先看付款是否进入区块，再看后面又接了几块。矿工选择打包哪些交易，全节点独立核对签名和金额，拒绝不符合规则的区块。

## 书店怎么对账

书店核对的是付到自己地址的那笔输出。把所有输出相加，就会把顾客找回的 19,500 聪也算进营业额。日后书店再花这笔钱，钱包会用原交易 ID 和输出在交易中的序号来指明要花哪一笔。

在比特币中，付款进入公认链上的区块就有一次确认，后面每接一个区块就多一次。要替换这段历史，需要积累更多工作量，这也是商家有时会等几次确认再发货的原因。

## 一笔交易怎样付清多张账单

公司用一笔十万聪的资金给两位外包人员各付三万聪。扣掉六百聪手续费，剩下的三万九千四百聪作为找零回到公司钱包。两人拿到的交易编号相同，财务还要记下各自的输出序号，才能把两张账单分开核销。

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin payment processing and confirmation counts](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Bitcoin outputs and transaction identifiers](https://developer.bitcoin.org/devguide/transactions.html)
