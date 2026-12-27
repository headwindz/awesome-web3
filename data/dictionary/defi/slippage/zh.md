---
term: "滑点"
topic: "defi"
definition: "滑点是提交订单时的预期价格与实际成交价格之差。"
---

报价预计收到 200 枚，实际到账 198 枚。少掉的 2 枚除以 200，实际滑点为 1%。设置的容忍度表示你最多愿意接受多少偏差。

<SwapLimit />

## 偏差出现在哪一步

报价到执行之间，别人可能先完成了兑换，池子里的储备随之变化。你这笔订单本身的[价格影响](../price-impact/zh.md)则可能已经包含在原报价里。

如果交易规定至少收到 199 枚，合约只能给出 198 枚时，按此限制就不能成交。执行尝试仍可能消耗网络费用。

## 指定到账量时怎样设限

买家必须收到 50 枚代币，预计要付 200 个单位。按简单百分比计算，容许多付 1% 就是最多付 202。若实际要付 201，交易可以完成。若要付 203，执行这一上限的路由就会拒绝成交。网络费另计。

## Further reading

- [Uniswap swaps and user protection](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf)
