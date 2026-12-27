---
term: "区块高度"
topic: "blockchain-basics"
definition: "区块高度表示从创世区块到当前区块隔了多少步。不同分支上的区块可能处于同一高度。"
aliases: ["Block Number"]
---

付款打包在第 800 块，最新区块高度是 802，为什么有三次确认？从 800 数到 802，包含付款的那一块也算一次。

<ConfirmationCount />

## 同一高度能有两块吗

高度表示从起点走了多少步。两个区块如果接在同一个父区块后面，高度就相同，内容和哈希却可能不同。

在[区块浏览器](../block-explorer/zh.md)里，高度方便定位，哈希能指明具体是哪一块。遇到分叉时，先确认付款所在的块还在当前主链上。

## 索引服务重启后从哪里继续

索引服务每处理完一块就保存高度和哈希。重启后，先向节点查询该高度对应的哈希。若两者不同，就往回找最后一个吻合的区块，撤销此后的入账记录，再扫描新分支。直接从下一个高度继续，数据库里可能留着已经失效的款项。

## Further reading

- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
