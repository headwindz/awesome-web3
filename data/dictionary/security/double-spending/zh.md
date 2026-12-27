---
term: "双重支付"
topic: "security"
definition: "双花指试图把同一笔钱花两次。共识规则决定相互冲突的付款中哪笔能写入公认的账本。"
---

咖啡馆和书店各看到一笔付款，花的却是同一个比特币输出。分开看两笔可能都有效。一旦一笔花掉了它，另一笔在这段历史上就无法再用它。

<SpendConflict />

## 为什么两张付款截图都不够

比特币节点要查每笔输入引用的[未花费交易输出](../../wallets-transactions/unspent-transaction-output-utxo/zh.md)是否仍然可用。如果两笔付款指向同一份输出，那么同一段有效历史最多只能容纳其中一笔。

收款方要核对的是自己收到的那一笔是否已经入块，以及后面又增加了多少个区块。看到付款请求和收到确认是两个阶段。

## 替换交易后商家还能收到钱吗

比特币钱包可以用花费相同输入、手续费更高的新交易替换待确认付款。若新输出仍向账单地址足额付款，商家就能在新交易确认后入账一次。交易编号变了，要核对输出和账单状态才能判断货款是否真的丢失。

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Bitcoin payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
