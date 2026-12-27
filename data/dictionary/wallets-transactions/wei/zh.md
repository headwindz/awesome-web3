---
term: "魏"
topic: "wallets-transactions"
definition: "Wei 是以太币的最小单位，1 ETH 等于 10¹⁸ wei。以太坊应用用整数个 wei 精确表示金额。"
---

把 10 wei 平分给三个账户，每个账户能分到 3 wei，还剩 1 wei。合约得事先规定这点余数怎么处理。

<IntegerSplit />

## 为什么软件要用这么小的单位

一枚[以太币](../../tokens-nfts/ether-eth/zh.md)等于十的十八次方 wei。合约以整数记录金额，钱包只在展示时移动小数点，避免用近似小数记账。

例如接口返回 1,500,000,000,000,000,000 wei，钱包显示 1.5 ETH。遇到代币余额还得另查它的小数位数，不能一律除以十的十八次方。

## 账单怎样避免舍入误差

一笔 1.000000000000000001 ETH 的付款对应 1000000000000000001 wei。先转成浮点数可能丢掉最后一 wei。可以把十进制文本直接解析成整数，与链上金额逐位核对，只在显示时舍入。测试时准备两张仅差一 wei 的账单。

## Further reading

- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
