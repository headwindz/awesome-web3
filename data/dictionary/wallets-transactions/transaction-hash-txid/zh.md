---
term: "交易哈希"
topic: "wallets-transactions"
definition: "根据交易的哈希计算得出的标识符，用来查询具体交易。"
aliases: ["Transaction ID","Tx Hash","TxID"]
---

钱包或节点可在列入前从签名的交易中获取交易编号。搜索您使用的网络的区块浏览器上的 ID, 然后检查区块，接收状态，以及最后状态。知道哈希只识别交易。

同一签名交易的两份副本通常在同一链条上产生相同的识别特征。为了检查它是否完成，使用哈希来检查其[交易回执](../transaction-receipt/zh.md)或将它纳入预定网络。

## 标识符可以跟踪到什么

钱包一掌握相关交易数据，即可计算或返回哈希。你可以用哈希来搜索一个探索者 寻找合适的网络。其结果可以从待决转为包括在内。然后，以太坊用户可以检查收据以查看执行状况，而只有哈希是无法确定的。

## 当交易改变时会发生什么

替换交易通常有不同的签名内容，例如新的收费字段，因此具有不同的标识符。钱包可以将旧的和新的尝试分组，因为它们涉及相同的付款或非付款。在对调动作时，使用实际包含的标识符，并检查其收件人、结果和网络。

## 找到实际降落的版本

钱包共享待付款的散数，然后用更新的收费设置播放替换。替换者通常有不同的哈希。在将原状态作为最终状态处理之前，请先检查哪个是hash, 哪个是网络的探索者。

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Ethereum JSON-RPC transaction by hash reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionbyhash)
