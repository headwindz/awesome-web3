---
term: "燃料上限"
topic: "wallets-transactions"
definition: "Gas 上限规定一笔交易最多能消耗多少 Gas。额度耗尽时，交易可能失败，已经消耗的部分仍要付费。"
---

给调用设置 80,000 Gas 的上限，回执显示用掉 52,000。相差的 28,000 是没用到的额度，执行费按 52,000 计算。

<FuelBudget />

## 上限不够会怎样

合约执行时逐步消耗 [Gas](../gas/zh.md)。如果整笔交易耗尽额度仍未完成，执行会失败，已经消耗的计算资源仍然收费。

提高用量上限相当于允许程序多走几步。每单位愿付多少钱则由费率参数设置，两项限制应分开看。

## 估算结果为什么会过时

合约循环处理队列。模拟时只有三项，预计消耗七万五千单位 gas。打包前又来了两项，实际需要十一万，九万的上限就不够了。若批处理函数允许指定最多处理几项，就更容易控制每次执行的工作量。

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
