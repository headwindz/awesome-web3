---
term: "权益证明"
topic: "blockchain-basics"
definition: "权益证明让验证者押入资产参与共识。协议规定投票权重、奖励和违规处罚。"
---

把 100 份质押拆到十个身份下，影响力就能翻十倍吗？如果按质押量计票，十个身份加在一起仍然只有 100 份权重。

<StakeWeight />

## 为什么要押入资产

质押让参与者把可计量的资产放进协议里。网络按规则选择出块者、统计投票，参与者也要承担违规的经济代价。

例如签署相互冲突的投票，可能触发[罚没](../../security/slashing/zh.md)。具体哪些行为受罚、损失多少，要看所在网络的规则。

## 多少节点离线会影响最终确认

四家运营方分别掌握 40%、25%、20% 和 15% 的有效质押权重。最大一家离线后，虽然还有三家在线，却只剩 60% 的投票权。以太坊检查点需要三分之二的权重才能达成共识。观察权重分布就能理解为何仍在出块却迟迟无法最终确认。

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
