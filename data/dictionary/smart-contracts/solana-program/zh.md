---
term: "Solana 程序"
topic: "smart-contracts"
definition: "在 Solana 上处理交易指令的可执行代码。"
---

指令指定目标程序，列出它可以读或写的账户，并传递指令数据。例如，象征性转账就引用了配有相关象征性账户的 Token 程序。

一个索拉纳程序使用交易中列出的账户处理指令。账户状态通常在程序可执行代码之外，[程序派生地址](../program-derived-address-pda/zh.md)可以给此程序一个可预测的地址来管理特定状态。

## 通过各种账户进行代码和数据查询

交易指令命名程序，提供输入字节，并列出通话中的账户。程序可以在应用更改前检查这些账户的签名、所有权和可写性。单项交易可结合若干指示。

## 寻找部署背后的权威

程序 ID 识别已部署的代码路径。一些已部署的程序根据它们的部署和配置情况，拥有升级权限。检查哪个程序识别接口呼叫，以及评估其行为时是否可以更新。

## 读取符号指令

移动标记的指示列出相关的象征性账户和权限，并援引象征性程序来应用其规则。同一交易中的另一项指示可以创建这种转让所需的账户。检查这两个说明比阅读顶级交易标签更能说明问题。

## 将程序与其更改的账户分离

索拉纳程序可以执行更新用户配置的规则，而单独的账户则保存每个配置的数据。交易中指定了指令使用的账户。运行时间和程序在记录任何允许的变更之前适用访问和所有权规则。

## Further reading

- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
- [Solana instruction structure](https://solana.com/developers/docs/core/instructions/instruction-structure)
