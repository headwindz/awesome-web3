---
term: "治理代币"
topic: "governance"
definition: "治理代币让持有人参与协议决策。持有多少代币能有多少话语权，由具体的投票规则决定。"
---

钱包今天有 500 枚代币，提案拍快照时只有 300 枚。若按快照时每枚一票计算，后来买入的部分在本次表决中没有票权。

<VoteQuorum />

## 一张票能决定什么

先看代币持有人有权修改哪些参数，再看票权如何计算。某些系统还要求提前委托，钱包里的余额和本次可投票数就可能不同。

表决结束时还要检查[法定人数](../quorum/zh.md)和赞成比例。有些投票只表达意愿，真正执行仍需金库签名人操作。

## 谁有权发起提案

某治理合约要求发起人拥有一万票委托权重。成员把自己的六千票委托给自己，再在指定检查点之前获得四千票委托，就能达到提案门槛。提案最终能否通过，还取决于截止时的参与票数和赞成票数。

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
