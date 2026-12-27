---
term: "分叉"
topic: "governance"
definition: "当区块链历史分成不同分支，或参与者采用不同版本的规则时，就会出现分叉。节点重新达成一致后，临时分支可能被舍弃。"
---

两个区块指向同一个父区块。即使所有节点运行相同的软件，也可能暂时各选一边。随着新区块到来，这种分叉可能自行消失。

<RuleChange />

## 分歧出在记录还是规则

短暂分叉时，各节点认可的规则相同，只是先收到的区块不同。等某一分支在共识规则下胜出，节点就能重新走到一起。

[硬分叉](../hard-fork/zh.md)涉及规则兼容性。如果新规则允许旧节点拒绝的区块，双方即使收到完全相同的数据，也可能长期得出不同结论。

## 永久分叉后的账本怎样分开

两条网络分开之前的一笔付款，在两边可能有完全相同的交易编号。分叉后，资金的去向却可能不同。汇入两边记录时，账务系统要标明所属网络，并约定期初余额如何结转。只按交易编号去重会丢失必要信息。

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum governance](https://ethereum.org/governance/)
