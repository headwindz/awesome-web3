---
term: "验证者"
topic: "blockchain-basics"
definition: "验证者核验候选区块，并投票确认链上的历史。在以太坊上，验证者被选中时还要提议新区块。"
---

验证者这一轮可能一直在检查别人提出的区块。即便自己没出块，也能通过签名投票告诉其他节点它支持哪段历史。

<StakeWeight />

## 一张票包含什么

验证者先通过[节点](../node/zh.md)获取并检查区块，再用签名表明自己支持的历史。网络汇总这些票，用来选择分支或确认检查点。

掉线时无法及时投票，签署相互冲突的消息则会留下违规证据。两种情况通常适用不同的处罚规则。

## 迁移验证节点时怎样避免重复签名

两台机器共用一把验证密钥时，可能各自看到不同链头并签出冲突消息。迁移时应先停掉旧机器的签名服务，按客户端支持的流程迁移签名历史，再启用新机器。随后按验证者编号核对任务完成情况。

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
- [EIP-3076 slashing protection interchange](https://eips.ethereum.org/EIPS/eip-3076)
