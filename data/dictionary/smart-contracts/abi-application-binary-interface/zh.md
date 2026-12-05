---
term: "应用二进制接口"
topic: "smart-contracts"
definition: "说明如何编码智能合约的输入、输出和事件，以供其他程序交互的规范。"
---

当 以太坊 应用程序呼叫合同时，ABI 告诉应用程序如何将函数选择器和参数编码为调用数据。它还给应用程序一个解码返回值和事件日志的图案。

想象一个显示代号传输表的钱包。它利用ABI将接收者和金额转换为[调用数据](../calldata/zh.md),然后利用事件图解来解释由此产生的[事件日志](../event-log/zh.md)。ABI 描述接口，而部署的字节码决定合同的实际作用。

## 编码函数调用

一个 Solidity ABI 指定了调用方如何将函数签名和参数值转换成字节。在一个共同的 EVM 调用中，选择器确定函数，其余数据编码其参数。钱包或库使用 ABI 构建请求，无需显示原始字节。

## 解码需要正确的方法

探索者使用ABI来解释调用数据、返回值和日志。错误或缺失的ABI可以掩盖交易要求的内容。如果涉及代理人，则核查合约地址、网络和执行。可读解码电话描述字段，而不是保证成功执行。

## 将按钮单击转换为字节

DApp呼叫合同功能 将20个单位转移给接收者其图书馆使用ABI将函数和参数编码为字节。它还可以利用ABI来解码结果或事件。ABI提供格式，而部署的合同提供实际行为。

## How it works

1. **编码**: 应用程序使用 ABI 编码函数选择器及其参数。
2. **执行调用**: EVM将编码的调用数据传送到合同中。
3. **解码结果**: 客户使用 ABI 来解释从交易的通话或日志返回的数据。

## Further reading

- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
