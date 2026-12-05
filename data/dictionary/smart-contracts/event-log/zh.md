---
term: "事件日志"
topic: "smart-contracts"
definition: "EVM 合约执行期间发出事件后，写入交易回执的记录。"
aliases: ["Transaction Log"]
---

每个日志包括排放合约地址、索引式专题和数据。应用程序可以通过地址和主题过滤日志，以跟踪象征性传输等事件。重新调用时所排放的日志随此调用的变化而被丢弃。

在更新余额后，符号可以发布传输日志。一名区块浏览器使用合同的[应用二进制接口](../abi-application-binary-interface/zh.md)解码字段。应用程序代码可以对这些日志进行索引，而合同的实际状况仍然决定目前的余额。

## 在转移通知存在的情况下

合同可在执行过程中发布带有索引专题和其他编码字段的事件。成功执行的日志出现在交易回执中。索引器可以通过合约地址和专题过滤，为特定事件或账户建立历史。

## 为什么日志需要解释

日志载有其排放合同所申报的信息。类似象征性的事件可以由不同的合同释放，所以检查发射者和ABI。连锁重组还可能使日志移位。对某一事件采取行动的申请应说明所涉区块的定居状况。

## 转到区块浏览器后

代币合约更新余额，并在交易成功时发布转让事件。索引器读取该事件，并使用它构建地址的活动种子。这项活动有助于观察员跟踪合同报告的内容。平衡查询直接读取合同的当前状态。

## Further reading

- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Solidity ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
