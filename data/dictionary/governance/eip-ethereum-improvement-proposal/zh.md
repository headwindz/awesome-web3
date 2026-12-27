---
term: "以太坊改进提案"
topic: "governance"
definition: "以太坊改进提案（EIP）把拟议的变更或约定写成文档，方便社区审查设计和实现要求。"
---

钱包开发者提到 EIP-20，网络工程师提到 EIP-1559。前者描述代币接口，后者改变了交易费用规则。两类提案共用一套编号。

## 提案编号能告诉你什么

编号方便不同团队引用同一份文本。例如钱包和交易所都能依照 [ERC-20](../../tokens-nfts/erc-20/zh.md) 规定的方法读取余额。涉及网络规则的改动还需要客户端实施和网络采用。

读一份 EIP 时，先看状态和适用范围，再确认你使用的软件或网络是否支持它。拿到编号只是讨论过程中的一步。

## 怎样把规范写成验收测试

钱包开发者实现新交易格式时，可以把每个必填字段写成一项测试。从有效样例中删除一个必填字段，核对客户端能否按预期拒绝。然后查目标网络的升级记录，确认从哪个区块开始支持这种格式。

## Further reading

- [EIP-1: EIP purpose and guidelines](https://eips.ethereum.org/EIPS/eip-1)
- [Ethereum governance](https://ethereum.org/governance/)
