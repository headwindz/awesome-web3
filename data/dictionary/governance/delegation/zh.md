---
term: "委托"
topic: "governance"
definition: "投票委托让持有人把票权交给代表行使，代币本身仍归持有人所有。"
aliases: ["Vote Delegation","Voting Delegation"]
---

你把 40 票委托给一位已有 60 票的研究员。在单纯委托投票权的制度下，对方可以投出 100 票，你的 40 枚代币仍在自己账户里。

<VotingPower />

## 委托会持续多久

常见安排是把[治理代币](../governance-token/zh.md)对应的票权交给代表，直到持有人更换代表或撤销委托。代表可以用这些票表决，却没有因此获得转走代币的权限。

如果提案已经拍过快照，今天更换代表可能只影响后续提案。要看本次投票采用哪一天的记录。

## 投票期间换代表会怎样

持有人在提案快照前把三百票委托给小林，快照后改委托给小凯。若治理合约读取历史检查点，本次提案的三百票仍归小林。只要委托持续有效，下次快照就会计给小凯。核对票数时要先找到快照时间。

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
