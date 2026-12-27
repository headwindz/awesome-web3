---
term: "点对点"
topic: "blockchain-basics"
definition: "在点对点网络中，计算机直接互传数据。区块链靠这些连接把交易和区块传给更多节点。"
---

电脑把交易发给三个相邻节点，它们又各自往外转发。远处的节点可能收到好几份，凭交易标识就能认出这是同一笔。

<PeerRelay />

## 没有总机怎样传话

每个[节点](../node/zh.md)只需维护一部分邻居。某条连接中断时，消息仍有机会经其他路径抵达，代价是各方看到消息的时间不完全一致。

转发解决消息怎样传开。两笔互相冲突的付款都传开之后，还得靠共识规则决定采纳哪笔。

## 交易为何迟迟没有传开

比特币节点可以先向邻居通告交易编号。已有这笔交易的邻居可以跳过下载，其余节点再索取内容，按本地转发规则检查后决定是否继续传播。因此，钱包连的节点已经看到付款，另一家浏览器仍可能暂时查不到。

## Further reading

- [Bitcoin peer-to-peer network](https://developer.bitcoin.org/devguide/p2p_network.html)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
