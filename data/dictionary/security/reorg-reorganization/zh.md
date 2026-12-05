---
term: "区块链重组"
topic: "security"
definition: "区块链更换其认可的规范链，替换链头附近原先接受的区块。"
---

如果两个区块在链头上竞争，当它们的分叉选择规则有利于另一个尖子时，节点可以交换树枝。废弃分支的交易可能以后再出现或失去事先确认。

失去正方位的分行所包括的交易，如果其投入用在赢家分行，则可能返回未决的集合库或成为无效。更多的[确认数](../../wallets-transactions/confirmations/zh.md)通常会减少在工作量证明系统中对短体的接触。

## 当节点切换分支时会发生什么变化

节点会找到共同的祖先，消除离开区块的影响，并根据其规则应用选定的分支。旧分行的交易可能出现在新的分行中，待决，或与已经包括在内的另一笔交易相冲突。

## 处理来自旧区块的记录

索引器可以存储块的hashes 和它处理的事件。如果所选的分支发生变化，这些关系就让它撤销或核对孤立区的记录。采取不可逆转行动的申请可以等到有更有力的解决证据后，再对新观察到的事件采取行动。

## 为何包括交易在内的交易会再次被搁置

两根树枝可简略地包括同一高度的不同区块。如果节点切换分支，只出现在废弃区块中的交易会留下所选的历史。如果仍然有效，可以再次列入，如果胜诉分行的支出相互冲突，则不列入。

## Further reading

- [Bitcoin developer guide to blockchains](https://developer.bitcoin.org/devguide/block_chain.html)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
