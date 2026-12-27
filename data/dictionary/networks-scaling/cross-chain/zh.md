---
term: "跨链"
topic: "networks-scaling"
definition: "跨链操作通过传递消息或证明，让不同区块链上的应用协同完成一件事。"
---

一条链上的投票修改了另一条链上的参数。整个过程可以没有任何代币转移，关键是目标合约怎样核实投票结果。

<Relay />

## 一条消息要走几步

源链记录投票结果，传递方把结果和核验材料带到目标链，目标合约验明来源后才修改参数。传递消息和接受消息由不同环节完成。

[跨链桥](../bridge/zh.md)常用类似流程处理资产。排查时可分别查消息编号和两边的交易记录，确定停在哪一步。

## 消息送达后为何还会失败

一个组织发消息修改另一条链上的参数。消息服务确认来源无误，接收合约却因数值超出范围而拒绝执行。排查时分别记录源链交易、消息编号和目标链回执。若参数本身不合规，重复投递也解决不了问题。

## Further reading

- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
- [Chainlink Cross-Chain Interoperability Protocol](https://docs.chain.link/ccip)
