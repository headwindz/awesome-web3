---
term: "代币兑换"
topic: "defi"
definition: "兑换是用一种资产换取另一种资产。链上交易应用给出路径和报价，结算合约检查成交条件是否符合你的限制。"
---

“花掉整整 10 枚 A”和“收到整整 10 枚 B”是两种订单。前者到账数量可变，后者则允许支出在上限内浮动。

<SwapLimit />

## 钱包里该核对哪个数字

固定输入时，核对最低到账量。固定输出时，核对最多会花多少。两个数字都用来限制报价变化造成的[滑点](../slippage/zh.md)。

例如目标是拿到 10 枚 B，最多花 12 枚 A。执行时若需要 13 枚 A，遵守上限的合约就会拒绝成交。

## 两种币的小数位不同时怎样对账

回执显示六位精度的代币扣了 2500000 个最小单位，八位精度的代币到账 125000000 个最小单位。换算后是用 2.5 枚换回 1.25 枚，每枚换回 0.5 枚。直接用原始数值相除会误算成 50。

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap routing and quote API reference](https://developers.uniswap.org/docs/api-reference/aggregator_quote)
