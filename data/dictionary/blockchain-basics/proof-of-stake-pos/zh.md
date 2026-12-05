---
term: "权益证明"
topic: "blockchain-basics"
definition: "利用质押资产来选择参与者或确定其共识权重的一类机制。"
---

在以太坊上，验证者质押 ETH 后，可以提议区块或对区块作出见证。某些冲突行为若有签名证据，就可能触发处罚。运行负责验证的节点和质押资金担任验证者，是两项不同的职责。

验证者投入质押资产，有机会被选为出块者或参与投票。某些协议对指定的冲突行为实施[罚没](../../security/slashing/zh.md)，使不诚实的投票可能带来经济损失。

## 质押如何影响区块决策

以太坊协议安排验证者提议区块，并要求他们对各自看到的链作出见证。投票按有效质押余额加权。节点检查投票消息，再根据共识规则选择链头并最终确定检查点。验证者可以因参与获得奖励，也可能因触犯相应规则损失奖励或质押资产。

## 比较不同网络时要看什么

权益证明是一类设计。各链对委托资格、退出等待时间和罚没证据的要求可能不同。用户要判断付款是否已结算，应看具体网络给出的确认或最终性信号。运营验证者还需要保护签名密钥并保持可靠运行。

## 从锁定质押到参与投票

假设一名验证者被选中提议区块。其他验证者可以核验区块，并对结果作出见证。协议决定质押如何影响这些职责，以及如何奖励或惩罚不同的行为。在设有罚没的系统中，对冲突结果签名投票可能危及质押资产。

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
