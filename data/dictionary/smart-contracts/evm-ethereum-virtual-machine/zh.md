---
term: "以太坊虚拟机"
topic: "smart-contracts"
definition: "以太坊虚拟机（EVM）执行合约字节码。只要规则、输入和初始状态相同，各节点就能独立算出相同的结果。"
---

成千上万台电脑运行同一场售票程序。给定相同的初始状态、交易和区块环境，它们对最后一个座位的归属必须算出相同结果。EVM 提供了共同的执行规则。

<FuelBudget />

## 同一段程序怎样在各地执行

开发者把源代码编译成字节码。节点逐条执行指令，按共同规则读取余额、更新存储，并用 [Gas](../../wallets-transactions/gas/zh.md) 记录执行消耗。

同一段代码遇到不同的初始库存，结果当然可能不同。重放旧交易时需要还原它执行前的状态，不能直接套用今天的余额。

## 计数器为什么要写入存储

合约先从存储中读出计数值 7，在 EVM 栈上加一，再把 8 写回存储。下次调用能读到 8，靠的是最后这步写入。若计算结果只留在内存或栈上，执行结束时这些临时数据就会消失。

## Further reading

- [Ethereum Virtual Machine](https://ethereum.org/developers/docs/evm/)
- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
