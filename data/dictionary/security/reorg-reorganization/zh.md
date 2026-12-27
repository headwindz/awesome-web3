---
term: "区块链重组"
topic: "security"
definition: "区块链重组指节点切换分支，原先接受的部分区块被替换。记在这些区块里的付款可能失去确认。"
---

回执起初显示第 50 块，后来却变成第 52 块。原区块退出主链后，付款又被打包，同一笔交易就有了新的区块号。

<ConfirmationCount />

## 确认数为什么会倒退

节点转向另一条分支时，原来区块带来的[确认数](../../wallets-transactions/confirmations/zh.md)可能消失。如果交易仍然有效，它就有机会被重新打包，并从新位置开始计数。

核对时比较交易哈希和区块哈希。交易哈希相同而区块变了，通常只需更新原订单的状态，避免重复入账。

## 怎样更正索引又避免重复付款

付款在区块 A 出现后，系统记为待入账。重组后同一笔交易又进入区块 B。此时应撤销与旧块的关联，记下新块并重新计算确认数。用独立账单号管理发货，就不会因为再次看到交易而重复寄货。

## Further reading

- [Bitcoin developer guide to blockchains](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
