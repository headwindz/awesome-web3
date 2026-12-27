---
term: "罚没"
topic: "security"
definition: "罚没是协议针对可举证的特定共识违规行为扣除验证者部分质押资产的处罚，例如验证者签署了相互冲突的投票。"
---

一名验证者停电漏投，另一名签了相互冲突的票。以太坊对两者的处理不同，因为后者留下了可核验的违规签名。

<Votes />

## 为什么违规有轻重之分

漏投可能只是网络故障。互相冲突的签名却能被其他节点拿来核验，协议因此可以对涉及的[质押](../../blockchain-basics/staking/zh.md)资产施加额外处罚。

在以太坊，遭罚没的验证者还会被强制退出。普通离线损失和罚没有不同的触发条件，读运行报告时要分开看。

## 共同故障为什么损失更大

以太坊的关联惩罚与同一时期被罚没的质押权重有关。如果大量验证者复制同一份错误配置并因此签出冲突消息，损失可能被放大。评估运营商时，要查清哪些验证者共用签名系统和故障切换流程。

## Further reading

- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
