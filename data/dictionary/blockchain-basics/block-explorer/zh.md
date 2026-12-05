---
term: "区块浏览器"
topic: "blockchain-basics"
definition: "用于查看和搜索区块、交易和地址等链上数据的工具。例如，以太坊有 Etherscan，Solana 有 Solscan，BNB Chain 有 BscScan。"
---

区块浏览器的后端看到一笔交易后，就可能显示它的交易哈希。查看交易回执可以确认执行是否成功。若要知道网络是否已最终确定该交易，还要查看区区块态。

输入[交易哈希](../../wallets-transactions/transaction-hash-txid/zh.md)，可查看交易是否被打包、涉及哪些地址，以及执行是否成功。区块浏览器索引公开链上数据，并通过网站展示。地址标签和解码后的描述是浏览器对原始记录的解读。

## 通过区块浏览器追踪付款

假设钱包将转账标记为已发送，并提供了哈希。到同一网络的区块浏览器搜索该哈希。状态为待处理，表示浏览器已经收到这笔交易。区块打包后，页面可以显示区块高度和费用。在以太坊上，失败的回执表示交易消耗了燃料，却没有完成所请求的操作。

## 阅读解码后的交易

代币转移可能显示在合约调用下，而不在交易顶层的金额字段里。浏览器通过事件日志把这类转移展示出来。浏览器也可能给地址添加易于识别的标签。重要的是核对合约地址，因为标签来自浏览器的编辑或解析规则。

## 确认转账是否成功

钱包给出交易哈希后，到同一网络的浏览器查询，检查状态、收款地址和金额。在支持智能合约的链上，顶层收款地址可能是合约，实际代币转移则单独显示在事件日志里。浏览器提供的是查看链上记录的界面。

## Further reading

- [Ethereum block explorers](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
