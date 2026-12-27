---
term: "调用数据"
topic: "smart-contracts"
definition: "Calldata 是传给以太坊合约调用的只读输入，通常指明要执行的函数并提供参数。"
aliases: ["Call Data","Transaction Input"]
---

交易发送了 0 ETH，却转走 50 枚代币。收款人和代币数量写在交易输入数据里，ETH 金额一栏完全可以是零。

<Decode />

## 怎样读懂输入栏

常见 Solidity 调用的前四个字节用来选择函数，后面的部分按[合约接口](../abi-application-binary-interface/zh.md)规定的类型排列参数。代币地址通常是这次调用的目标，真正的收款人则写在参数里。

因此，查代币付款时要分清合约地址和最终收款地址。输入描述想做什么，实际结果还要看回执。

## How it works

1. **选择函数**: 钱包根据合约接口确定要调用的函数。
2. **编码参数**: 钱包在函数选择器后写入收款地址和数量。
3. **读取指令**: 代币合约解析输入数据并检查能否完成转账。

## 变长参数从哪里开始

假设 Solidity 函数接收一个整数和一个字符串。按标准 ABI 编码，第二个字存放字符串数据的偏移量。头部有两个字，所以偏移通常是 64 字节，从选择器之后的参数区起算。到达该位置后，解码器先读取字节长度，再读取正文。

## Further reading

- [Solidity ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
