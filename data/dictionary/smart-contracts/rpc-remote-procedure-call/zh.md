---
term: "远程过程调用"
topic: "smart-contracts"
definition: "远程过程调用（RPC）让应用向节点发出请求，例如查询余额或广播已签名的交易。"
---

两个应用给同一地址显示了不同余额。先查各自节点的最新区块号，再指定同一个区块比较余额，就能分清是查询时间不同，还是数据真的对不上。

<NodeLag />

## 应用怎样向节点提问

RPC 是应用和远程节点约定的问答方式。查询余额时给出地址和区块位置，查询[交易回执](../../wallets-transactions/transaction-receipt/zh.md)时则给出交易哈希。节点根据自己已有的数据返回结果。

查不到回执可能是交易还没入块，也可能是节点尚未同步。先确认网络、区块位置和查询参数，再解释空结果。

## 怎样让多次查询对应同一时刻

资产看板用 latest 连查十种代币。查到一半刚好出了新区块，一笔换币可能只算进了其中一边。先取得区块标识，再让每次读取都使用同一标识。保存区块哈希还能方便日后按同一段历史复核。

## Further reading

- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
