---
term: "回滚"
topic: "smart-contracts"
definition: "EVM 将失败调用中已作出的状态更改撤销的操作。"
aliases: ["Execution Reverted"]
---

明确的 REWLT 指令可以将错误数据返回到调用者。打电话的人可以处理嵌套电话的故障，并且可以继续。当顶级交易恢复时，其应用程序级别的变化和日志被丢弃，而包含的交易仍然可以消耗燃料并生成一个失灵状态的收据。

返回会回滚错误调用中的更改。如果一项外部合同发现这一失败，它可以继续自己执行。如果顶级交易失败，其[交易回执](../../wallets-transactions/transaction-receipt/zh.md)记录失败，发送者通常仍为所使用的燃料支付费用。

## 状态变化的发生

当打电话者违反一项要求或下游电话失灵时，合同可以恢复。放弃复拨中的国家变化。打电话者有时可以处理一个失败的分机，所以看到内部回转并不总意味着外部交易失败。

## 为什么收据仍然重要

失败的顶级执行可以包含在块和消耗燃料中。模拟可以帮助在广播前找出原因，但相关的链条状态可以改变。检查收件状况，如果有，检查报告的错误或执行跟踪，以了解实际结果。

## 失败的合约调用还能活下来吗

合同启动一系列更新，但发现要求的条件为假。回复会回滚那通电话的更新内容。如果失败达到顶级，交易报告失败，其状态变化回落。发件人仍然可以支付已经执行的燃料费用。

## Further reading

- [EIP-140 REVERT instruction specification](https://eips.ethereum.org/EIPS/eip-140)
- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
