---
term: "交易哈希"
topic: "wallets-transactions"
definition: "交易哈希也叫交易 ID，是查询一笔交易的标识。拿到它可以进一步查证交易有没有被打包、执行结果如何。"
aliases: ["Transaction ID","Tx Hash","TxID"]
---

相隔一分钟给同一个人转了两笔同样的金额。收款人可以用两笔交易各自的哈希匹配发票，无须靠金额猜测。

<Receipt />

## 有了哈希为什么还要查状态

钱包在交易签好时就能算出标识，那时网络可能还没收到它。到对应网络查[交易回执](../transaction-receipt/zh.md)，才能继续判断是否入块和执行成功。

同一笔付款的哈希可以反复复制。收款系统除了核对双方地址、资产和金额，还要防止同一条记录被多次抵账。

## 为什么还要记下输出序号

比特币收款服务在同一笔交易中收到两个输出，各八千聪。两笔的交易编号和金额都一样。把交易编号分别与输出序号 0 和 1 配对，系统就能独立登记两笔入账，以后也能查出哪一笔已被花掉。

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Ethereum JSON-RPC transaction by hash reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionbyhash)
