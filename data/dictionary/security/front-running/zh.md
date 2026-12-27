---
term: "抢跑"
topic: "security"
definition: "抢跑指利用提前看到的待处理交易，把自己的操作排在对方之前执行，从中获利。"
---

你先提交购买请求，回执却显示别人排在前面。分析时要分清两件事，订单何时被人看见，以及最终在区块里排第几。

<TransactionOrder />

## 先提交和先执行为什么不同

节点接收消息需要时间，网络也没有一只给所有请求统一盖章的时钟。区块内顺序才是合约真正执行的顺序。

如果有人利用先看到的订单信息抢先成交，就涉及抢跑。这是[最大可提取价值](../mev-maximal-extractable-value/zh.md)的一种来源。仅凭交易序号，通常无法还原对方何时知道了你的订单。

## 执行记录能证明什么

两人竞拍同一件物品，先执行的出价提高了最低有效报价，后一笔因此失败。用相同初始状态把执行顺序倒过来重放，可以衡量排序造成的影响。若要证明有人先看到待处理报价再故意抢先，还需要独立的时间证据。

## Further reading

- [Ethereum guide to maximal extractable value](https://ethereum.org/developers/docs/mev/)
- [Uniswap guide to swap execution](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
