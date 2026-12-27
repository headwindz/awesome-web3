---
term: "Solidity 编程语言"
topic: "smart-contracts"
definition: "Solidity 是编写智能合约的编程语言，编译器把源代码转换成以太坊虚拟机能执行的字节码。"
---

用 Solidity 的无符号整数把五张票均分给两队，每队得到两张。整数除法舍去小数，剩下那张怎么处理得由开发者另写规则。

<IntegerSplit />

## 从源代码到执行结果

Solidity 编译器把合约转成[以太坊虚拟机](../evm-ethereum-virtual-machine/zh.md)能执行的字节码。变量类型决定哪些数值可以表示，也会影响运算结果。

检查分票规则时，可以分别代入四张、五张和一张票。最后一种尤其容易漏掉，两队都分到零张，剩下的一张仍需要安排。

## 局部变量怎样影响合约状态

函数把成员资料读入 memory 变量后修改昵称，改动只发生在副本上，除非再把副本写回。局部 storage 引用则指向原记录，调用成功后字段修改会保留。测试时应另发一次读取请求，确认新昵称确实保存下来。

## Further reading

- [Solidity language documentation](https://docs.soliditylang.org/en/latest/)
- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
