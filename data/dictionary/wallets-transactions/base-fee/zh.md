---
term: "基础费用"
topic: "wallets-transactions"
definition: "以太坊基础费是区块内每单位执行 Gas 的最低价格。它随需求调整，收取的这部分费用会被销毁。"
aliases: ["Gas Base Fee"]
---

假设基础费是每单位 Gas 18 gwei，实际小费是 2 gwei。每付出 20 gwei，以太坊会销毁其中的 18，另外 2 归区块指定的收款方。

<FeeCap />

## 下一块的价格怎样变化

以太坊根据上一个区块的 Gas 使用量与目标值之间的差距调整基础费。用量超过目标，下一块的基础费就会上调，低于目标则下调。

用户另设[优先费](../priority-fee/zh.md)和总价上限。如果总价上限连基础费都覆盖不了，这笔交易就只能等费率下降或由用户更新报价。

## 费用上限为什么会让交易等下去

假设基础费为 80 gwei，以太坊满块让下一块的基础费上涨 12.5%，达到 90。总费率上限若只有 85，即使小费设得很高，也进不了下一块。要等基础费降回上限以内，或由发送方替换交易。

## Further reading

- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
- [Ethereum gas and fee guide](https://ethereum.org/developers/docs/gas/)
