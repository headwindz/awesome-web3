---
term: "法定人数"
topic: "governance"
definition: "法定参与门槛规定一次投票至少需要多少人或多少票权参与。即使赞成票占多数，参与量不足也可能让提案失败。"
---

提案要求至少 100 票参与，已有 99 票赞成。如果弃权也计入参与票数，最后一张弃权票就能让提案达到门槛，而赞成票一张也没增加。

<VoteQuorum />

## 哪些票算参与

同样是 99 票赞成、1 票弃权，只统计赞成票的规则会得到 99，计入弃权票则得到 100。还有些系统按票权总量计算，一位代表可能持有许多人的[委托](../delegation/zh.md)。

先算参与量有没有达标，再按规则比较赞成和反对票。两道条件中任何一道没通过，都可能使提案失败。

## 怎样从合约读懂计票方式

OpenZeppelin 的 Governor 合约可以通过 COUNTING_MODE 说明规则。看到 quorum=for,abstain，就把赞成和弃权票相加。看到 quorum=bravo，则只算赞成票。

假设前一种规则要求参与量达到 100，且赞成多于反对才通过。60 票赞成、40 票弃权、70 票反对，参与量刚好达到 100，但反对票更多，提案仍然失败。

## 门槛按哪一天的供应量算

治理规则要求达到提案快照时供应量的 4%。当时共一百万枚，门槛就是四万票。后来增发二十五万枚，按实时供应量计算的看板会显示五万票。若已有四万五千张有效参与票，按快照规则其实已经达标。

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
- [OpenZeppelin Governor counting modes](https://docs.openzeppelin.com/contracts/5.x/api/governance)
