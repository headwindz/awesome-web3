---
term: "空投"
topic: "tokens-nfts"
definition: "空投按规则向选定的地址分发代币，有的直接到账，有的需要用户主动领取。"
---

项目给周五持有通行证的人发奖励。周六买下通行证会改变现任持有人，周五的资格名单却不会跟着改。

<Snapshot />

## 有资格和到账差几步

有的项目直接发到符合条件的地址，有的要求用户向[智能合约](../../smart-contracts/smart-contract/zh.md)提交领取请求。后者通常要核对资格、是否已经领过和领取期限。

查不到余额时，可以从快照时的持有人查起，再看有没有领取记录。收到陌生代币也不能证明附带的领取网站可信。

## 领到的数量为什么和当前余额无关

某活动按第 500 块时的积分分配，每分可领两枚。一个地址当时有 70 分，现在有 90 分，仍只能领 140 枚。领取合约还可能把这份额度标为已用。再次领取没有结果时，要分别查历史积分和领取状态。

## Further reading

- [Optimism Airdrop #4 eligibility](https://optimism.io/blog/drop-4-create-together-benefit-together)
- [Uniswap UNI launch](https://blog.uniswap.org/uni)
