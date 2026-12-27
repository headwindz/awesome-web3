---
term: "交易回执"
topic: "wallets-transactions"
definition: "以太坊交易回执记录已打包交易的执行结果，包括成功与否、Gas 用量和事件日志。"
aliases: ["Tx Receipt"]
---

一笔以太坊交易已经入块，回执状态却是 0。回执同时记录了交易已打包和执行失败。只看区块号就会漏掉后一半信息。

<FuelBudget />

## 怎样读成功的回执

以太坊回执状态为 1，说明外层交易执行成功。若目标是收到代币，还要核对代币合约发出的[事件日志](../../smart-contracts/event-log/zh.md)，确认转入地址与数量。

回执里的实际 Gas 用量和有效单价可以用来计算执行费。失败交易同样可能有这两项数据，所以扣费和付款成功要分开判断。

## 怎样读出单笔交易的费用

某笔回执的 cumulativeGasUsed 为五十万，gasUsed 为四万二千。前者包含本块此前交易的消耗。计算本笔执行费时，用后者乘以 effectiveGasPrice。若交易还携带 Blob，另有数据费，只算执行费可能低估实际扣款。

## Further reading

- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [EIP-4844 blob fees](https://eips.ethereum.org/EIPS/eip-4844)
