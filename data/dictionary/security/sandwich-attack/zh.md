---
term: "夹子攻击"
topic: "security"
definition: "夹子攻击指有人在一笔兑换前后安排交易，利用价格变化获利，让被夹的用户以更差的价格成交。"
---

兑换成交价比预期差，前后的交易可能有助于解释价格变化。光凭成交价不理想，还无法断定有人刻意夹击这笔订单。

<SwapLimit />

## 成交价为什么贴近下限

在按库存报价的池子里，前一笔交易能改变你面对的价格。若有人在你的订单前后安排关联交易并从中获利，就可能构成夹子攻击。

[滑点](../../defi/slippage/zh.md)限制决定你能接受的最差结果。分析这类[最大可提取价值](../mev-maximal-extractable-value/zh.md)时，还要核对相邻交易的关联和资金变化，市场正常波动也会影响成交。

## 怎样估算买家少拿了多少

买家实际收到 96 枚。用疑似夹击前一笔交易发生前的状态重放买单，扣除相同费用后可得 99 枚。按这个基准少拿了三枚。要查明原因，还要排查中间是否有其他交易，以及前后两笔仓位是否真的互相抵消。

## Further reading

- [Ethereum guide to maximal extractable value](https://ethereum.org/developers/docs/mev/)
- [Uniswap guide to swap execution](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
