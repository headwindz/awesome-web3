---
term: "Solidity 编程语言"
topic: "smart-contracts"
definition: "以太坊及 EVM 兼容链编写智能合约的主要编程语言。它采用静态类型和面向对象设计，受到 JavaScript、Python 与 C++ 等语言影响。"
---

Solidity 编译器生成 EVM 字节码和 ABI。节点执行已部署的字节码，而应用程序则使用 ABI 编码电话和解释合同回复。

固态被编译为[以太坊虚拟机](../evm-ethereum-virtual-machine/zh.md)的字节编码。编译者还制作了ABI, 它告诉应用程序如何编码电话。网络一旦部署，将执行字节码而不是原始源文件。

## 从源代码到部署

编译者将 Solidity 翻译成 EVM 字节码，并制作了ABI 来解释其他软件如何调用它。部署交易根据网络规则订立合同。区块区块浏览器可以使用指定的编译器配置，对照已部署的字节码校验已公布的源代码。

## 为什么可读代码仍然需要上下文

函数名称可以解释意图，但所部署的代码和当前状态决定发生的情况。访问检查、外部电话和代理配置可以改变有效行为。工程师在评估一项交易时，检查这些依赖性以及 " 团结 " 源。

## 出入控制方面一个熟悉的例子

合同可以规定一种撤回功能，用以核对电话来电人与存放在链子上的所有人的关系。源头可以显示支票，而部署合同的当前状态 确定谁可以通过它。代理升级可能会进一步更改执行检查的代码，所以所有三个事实都很重要。

## 合同汇编后会发生什么情况

一位开发商写下一个具有存储数字功能的 Solidity 合同。汇编者可制作用于部署的字节代码和客户的ABI。钱包然后将编码的电话发送到已部署的字节码中。当某人试图将部署的代码与源代码匹配时，精确的编译器和设置很重要。

## Further reading

- [Solidity language documentation](https://docs.soliditylang.org/en/latest/)
- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
