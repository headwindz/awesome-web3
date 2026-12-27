---
term: "软分叉"
topic: "governance"
definition: "软分叉收紧共识规则。符合新限制的区块仍能通过旧节点的检查。"
---

把区块大小上限从两个单位收紧到一个单位，新规允许的区块也都符合旧上限。旧节点即使不会执行新限制，也能接受这些区块。

<RuleChange />

## 兼容为什么还有方向

假设旧矿工仍然生产 1.5 单位的区块，旧节点觉得合规，新节点却会拒绝。因此即使旧节点能读懂新链，也无法独立检查新增限制。

判断升级类型时，可以问新规则有没有放行以前禁止的区块。放行这类区块涉及[硬分叉](../hard-fork/zh.md)。

## 版本位能说明什么

按比特币 BIP 9 的设计，矿工在指定周期内通过区块版本位表明准备情况。信号达到门槛后，升级可以先锁定，稍后才强制执行。测试一笔原先有效的交易时，要分清当前处于锁定期还是规则已经生效。

## Further reading

- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
- [BIP-9: Version bits deployment](https://bips.dev/9/)
