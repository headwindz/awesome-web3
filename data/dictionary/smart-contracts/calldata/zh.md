---
term: "调用数据"
topic: "smart-contracts"
definition: "以太坊交易或外部合约调用传入的原始输入字节。"
aliases: ["Call Data","Transaction Input"]
---

对于标准的 ABI 编码函数调用，前四个字节选择该函数，以下字节编码其参数。Calldata 还可以包含其他协议特定数据。卷号使用 以太坊 交易调用数据发布二层 节点所需的数据。

对 EVM 合同呼叫的输入可包含编码函数选择器和参数。[应用二进制接口](../abi-application-binary-interface/zh.md)告诉客户如何解释这些字节。Calldata在执行期间是只读输入，而储存则保持合约状态。

## 指示如何达成合同

以太坊 交易的数据字段可包含函数选择器，然后是 ABI 编码参数。在调用中，EVM将这些字节作为只读输入。路由器可以检查论点，并要求其他合约执行所要求的行动。

## 调用数据、内存和存储状态

Calldata为通话提供了投入。内存是临时工作空间，各种交易的存储始终存在。在探索者中打开调用数据显示请求，而收据或以后的状态查询则显示其效果。

## 阅读广播请求

转换路由器的交易可以有一个零本地值字段，并且仍然通过调用数据中的象征性金额。路由器读取这些字节，并可以使用备抵来传输输入符号。检查解码参数，看看要求什么，以及日志或平衡值，看看发生了什么。

## 什么合同从钱包里得到

当钱包要求签订转让资金的质证合同时，目的地地址将指明质证合同。调用数据编码所选函数和数值，如收件人和数量。钱包解码器如果有正确的接口信息，可以将这些字节转换为名称和值。

## How it works

1. **选择动作**: 钱包在目标合同中准备呼叫函数。
2. **编码参数**: 函数选择器和参数被装入交易的数据字段。
3. **读取输入**: 合同将字节解释为执行交易的一部分。

## Further reading

- [Solidity ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
