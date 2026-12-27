---
term: "权威证明"
topic: "blockchain-basics"
definition: "权威证明只允许获准的签名者出块。谁能修改名单，谁就能影响哪些人有权出块。"
---

假设五家航运公司共同记账。第六家公司能查每笔交货记录，想签署新区块却要先获准。谁有权批准，谁就能决定哪些机构可以参与出块。

<Authority />

## 谁有资格签名

网络维护一份获准参与的[验证者](../validator/zh.md)名单。节点收到新区块时，除了检查交易，还要核对签名人是否有权在这一轮出块。

评估这种安排，要看谁能修改名单、成员失联时如何替换，以及几家机构是否实际受同一方控制。

## Clique 如何更换签名者

采用 Clique 的联盟链有五名签名者时，三名不同的签名者就能通过区块头投票移除一名即将退出的成员。移除后，有权签署后续区块的名单随之改变。交接前还要核对在线人数，因为刚签过区块的成员短时间内不能连续出块。

## Further reading

- [EIP-225: Clique proof-of-authority design](https://eips.ethereum.org/EIPS/eip-225)
- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
