---
term: "区块"
topic: "blockchain-basics"
definition: "区块把一批交易按顺序打包，并指向上一个区块。节点核验通过后才会接受这批交易带来的变化。"
---

两笔转账的区块号和时间戳都相同，怎么判断先后？在以太坊上，看交易在区块里的序号，序号小的排在前面。

<TransactionOrder />

## 区块里还有什么

区块把一批交易连同核验它们所需的信息组织起来。区块头通常包含指向前一区块的哈希，方便节点沿着历史逐块检查。

如果两笔交易都想买最后一张票，先后顺序可能改变结果。[共识机制](../consensus-mechanism/zh.md)让各节点就采用哪一段有序记录达成一致。

## 还原区块内的执行过程

某账户在上一区块结束时有六枚代币，在本块序号 2 的交易中收到四枚，随后在序号 5 转出九枚。排查时要从父区块的状态开始按顺序重放。只看期初余额，会误以为这笔九枚的转账一定会失败。

## Further reading

- [Bitcoin block header reference](https://developer.bitcoin.org/reference/block_chain.html#block-headers)
- [Ethereum block structure](https://ethereum.org/developers/docs/blocks/)
