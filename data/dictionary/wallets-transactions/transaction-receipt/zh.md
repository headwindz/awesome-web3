---
term: "交易回执"
topic: "wallets-transactions"
definition: "以太坊中用于记录一笔已打包交易执行结果的数据。"
aliases: ["Tx Receipt"]
---

收据提供区块参考、执行状态、使用的燃料和任何未亡事件记录。交易失败时可持有收据并消耗燃料。收件在列入后出现，并提及某一特定块，因此申请仍可等待最后决定。

收据可以显示交易已包含但失败。它记录了执行信息，例如所使用的燃料和未执行的[事件日志](../../smart-contracts/event-log/zh.md),而签字的交易记录了发送者要求做的事情。

## 如何照顾包容

以太坊收据将交易与一个区块挂钩，并报告了执行状况、所使用的燃料和日志。为了进行交换，提交的电话说明了发送人所要求的内容。收据和结果显示发生了什么区块浏览器可以这样报告执行失败，即使交易有区块号并支付费用。

## 为何应用程序读取日志

如果代币合约在成功执行期间发出事件，日志可以帮助应用程序识别转让。日志是特定合同所排放的结构化数据，因此是合约地址和事件类型物质。收据属于一个区块，申请需要结算保证，也检查该区块是否仍然被接受。

## 执行后检查成功率和效果

收据可以表明交易使用了燃料，但失败了，即使它包含在一块块内。对于成功的合同呼叫，其活动日志可以显示所发合同的代币转移或批准。一起阅读状态和日志以了解结果。

## Further reading

- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
