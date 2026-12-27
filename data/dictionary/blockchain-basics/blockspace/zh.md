---
term: "区块空间"
topic: "blockchain-basics"
definition: "区块空间是每个区块能容纳的交易和数据量。需求超过容量时，用户往往要通过手续费竞争打包机会。"
aliases: ["Block Space"]
---

两笔交易愿付的手续费相同，其中一笔占用的空间却是另一笔的两倍。按每虚拟字节的收入算，比特币矿工打包小的那笔，费率就高一倍。

<FeeDensity />

## 为什么有人愿意多付费

每个区块能容纳的工作量有限。待处理交易一多，愿意为同样空间付更多费用的人，就更有机会被优先选中。

各条链衡量容量的方法不同。以太坊用 Gas 计量执行工作量，区块使用量还会影响下一块的[基础费](../../wallets-transactions/base-fee/zh.md)。

## 合并发放能省多少容量

假设单独发一笔奖励消耗五万单位 gas，发十笔就要五十万。合约把共同步骤只做一次，若批量发放消耗三十三万，就能省十七万。但区块若只剩三十万容量，整批交易放不下，拆开的几笔反而能先执行。

## Further reading

- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
