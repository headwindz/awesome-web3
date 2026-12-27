---
term: "燃料"
topic: "wallets-transactions"
definition: "Gas 衡量以太坊交易消耗的计算资源。实际用量乘以有效单价，就是交易执行费。"
---

两次调用都用掉 50,000 Gas。单价为 20 gwei 时花费 0.001 ETH，降到 10 gwei 时只花 0.0005 ETH。工作量相同，费用减半。

<FeeCap />

## 哪些操作消耗更多 Gas

[以太坊虚拟机](../../smart-contracts/evm-ethereum-virtual-machine/zh.md)给指令规定了不同的消耗。更新合约存储通常比做一次简单加法更费 Gas，所以两笔转账即使金额相同，执行费也可能不同。

交易执行到一半遇到条件不满足，状态可以回滚，已经做过的计算仍要付费。查回执时，把实际用量乘以有效单价。二层网络还可能另收数据发布费。

## 怎样比较两版合约的执行成本

在输入和初始状态相同时，甲版使用九万单位 gas，乙版使用六万五千单位。按每单位 20 gwei 计算，每次节省 0.0005 ETH。测试还要分别覆盖空记录和已有记录，因为首次写入与更新原值的成本可能不同。

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
