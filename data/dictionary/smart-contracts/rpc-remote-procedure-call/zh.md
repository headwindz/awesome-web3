---
term: "远程过程调用"
topic: "smart-contracts"
definition: "客户端应用与区块链节点通信的机制，应用可以借此读取链上数据或提交交易。"
---

钱包可以通过 RPC 查询读取余额，并通过同一端点单独播放签名的交易。一个缓慢或老化的 RPC 提供商即使在链条继续运行时也会让钱包的视图落后。

钱包可以询问 RPC 端点的余额，发送签名的交易，或者查找[交易回执](../../wallets-transactions/transaction-receipt/zh.md)。终点报告它的节点所看到的。当申请取决于答案时，独立核查可能很重要。

## 钱包和节点之间的界面

钱包可以使用 RPC 调用查询余额，模拟调用，或播放已经签名的交易。节点返回有条理的反应 应用可以解码。远程托管端点可以更容易地设置，同时成为对应用程序对网络观点的依赖。

## 阅读上下文的答复

终点可以报告一个腐烂的块块或连接到不同的链条。模拟读取特定状态，可产生与所包括交易不同的结果。当呼叫结果与钱包显示发生冲突时，请检查链条 ID、区块引用和交易回执。

## 钱包要求什么节点

要显示账户余额，钱包会向 RPC 端点发送读请求并显示结果。要播放付款，它通常在当地签名，并通过RPC发送签名的交易。满足难民保护委员会要求的服务也可强制执行其自身的费率限额或落后于链条。

## Further reading

- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
