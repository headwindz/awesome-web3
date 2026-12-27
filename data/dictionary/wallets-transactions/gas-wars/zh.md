---
term: "燃料费竞价"
topic: "wallets-transactions"
definition: "Gas 大战指大量用户为争夺有限的区块空间竞相提高手续费，常见于热门项目开售时。"
---

一百个人在同一区块里抢十张票。加钱争取靠前的位置，也变不出第十一张票。排在后面的调用即使失败也可能花费 Gas。

<SupplyRace />

## 一场抢购里有两种稀缺

一种是票少，另一种是[区块空间](../../blockchain-basics/blockspace/zh.md)有限。用户提高优先费争取尽快入块，但合约处理到自己的请求时，库存可能已经清零。

事后核对花费时，把买票的价款和执行合约的费用分开看。即使没有买到票，失败回执里也可能记着执行成本。

## 没抢到的人花了多少钱

发售只剩十件商品，三十笔交易先后执行。假设二十笔回滚，每笔消耗四万单位 gas，实际每单位 100 gwei，没抢到的用户合计也花了 0.08 ETH。若报告只统计成功铸造的交易，就会漏掉这部分竞争成本。

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
