---
term: "共识机制"
topic: "blockchain-basics"
definition: "共识机制规定了节点怎样确定交易顺序，以及账本出现分歧时怎样选出共同认可的版本。"
---

同一枚币被拿去付款两次，不同电脑收到两笔交易的顺序可能相反。即便两个签名都有效，大家还得就记录哪一笔达成一致。

<VoteOverlap />

## 节点怎样消除分歧

节点先排除不合规则的交易和区块，再用共同规则决定跟随哪段历史。先被采纳的付款花掉了那笔钱，另一笔就失去了可花的输入。

各网络处理分歧的办法不同。要判断一次付款何时足够确定，还要看网络怎样提供[最终性](../finality/zh.md)。

## 两个看板为什么会显示不同结果

两家服务显示的最新高度相同，却可能只有一家给用户入账。先比较链头哈希，再往前找共同祖先。如果后续区块都接在其中一条分支上，两家服务就能按网络的分支选择规则，从共同祖先重新计算余额。

## Further reading

- [Ethereum consensus mechanisms](https://ethereum.org/developers/docs/consensus-mechanisms/)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
