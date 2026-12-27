---
term: "区块浏览器"
topic: "blockchain-basics"
definition: "区块浏览器把链上记录整理成可搜索的数据，方便你查转账进度、看合约或追踪地址的活动。"
---

同一个地址向店铺付了三笔同样的金额。按金额查，三笔都符合条件。用顾客提供的交易哈希，就能定位到其中一笔，再核对订单。

<NodeLag />

## 怎样核对一笔订单

打开对应网络的浏览器，输入[交易哈希](../../wallets-transactions/transaction-hash-txid/zh.md)，先确认交易是否成功，再核对收款地址、资产和数量。代币付款要看代币转移记录。

同一个哈希也可能被顾客重复提交。商店还要核对这条记录是否已经匹配过别的订单。

## 核对换币到账数量

换币交易的接收方可能是路由合约。打开回执，按目标代币的合约地址找到转账事件，再核对收款地址和小数位。若精度为六位，原始数值 2450000 表示到账 2.45 枚。只凭简称筛选可能混入同名代币。

## Further reading

- [Ethereum block explorers](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [ERC-20 transfer events](https://eips.ethereum.org/EIPS/eip-20)
