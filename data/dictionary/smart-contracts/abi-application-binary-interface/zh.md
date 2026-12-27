---
term: "应用二进制接口"
topic: "smart-contracts"
definition: "应用二进制接口（ABI）规定软件怎样把合约调用编码成字节，以及怎样解读返回值和事件。"
---

钱包把一串字节显示成“向小林转 25 个单位”。合约接口告诉它哪部分字节代表收款人，哪部分代表金额。

<Decode />

## 从按钮到字节再回到文字

用户选择转账，钱包按 ABI 把函数和参数编码成[调用数据](../calldata/zh.md)。接收合约按约定读取这些字节，找到相应逻辑。

执行后，应用还能按 ABI 解读[事件日志](../event-log/zh.md)。解码能说明字节按这份接口应怎样理解，合约实际行为仍取决于部署的代码。

## 一次转账调用占多少字节

以标准 ERC-20 的 transfer 调用为例，开头 4 字节用来选择函数，收款地址和整数金额各占 32 字节，合计 68 字节。金额字段里的 25 表示 25 个最小单位。钱包还得知道代币的小数位数，才能换算成用户看到的数量。

## How it works

1. **编码请求**: 应用按 ABI 编码转账函数、收款地址和数量。
2. **执行调用**: 虚拟机把调用数据交给代币合约处理。
3. **解读结果**: 应用使用 ABI 解析返回值或事件日志。

## 怎样解读代币转账参数

调用 transfer(address,uint256) 时，四字节选择器后面跟着两个各占 32 字节的数据字。第一个放补齐长度的收款地址，第二个放整数金额。ABI 能帮助解出这两个值。要把 1000000 显示成一枚，还得另外查到代币精度为六位。

## Further reading

- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [ERC-20 transfer parameters](https://eips.ethereum.org/EIPS/eip-20)
