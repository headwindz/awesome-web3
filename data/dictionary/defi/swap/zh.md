---
term: "代币兑换"
topic: "defi"
definition: "一种资产换成另一种资产的交易，在去中心化交易所中常通过流动性池完成。"
---

路由器可选择单一的流动性池，通过中间牌子进行交易，或将交易分成不同的流动性池。价格影响取决于沿途的贸易规模和现有流动性。许多精确投入互换执行最小输出，如果交易无法交付，则返回。

交换可指定要输入的内容和最小值，或设定所选输出的最大输入值。引用来自交易地点的当前状态，[滑点](../slippage/zh.md)设置控制了用户执行前接受多少更改。

## 精确输入和精确输出

通过精确输入交换 发送者可以确定花费多少 并且可以设定最低的收据发送者如果有确切输出，则要求具体数量，并可以设定最大输入量。这些界限是交易进行时路由器或集合器检查的结算条件。

## 为何路线会影响结果

通过两个投资池进行的交易比直接途径可以找到更深的流动性，同时在两个步骤都收费和执行。阅读交易后在收据或余额中交付的数额。所引用的路线在计算时说明了预定路径。

## 读取双跳路径

如果一个直接的A到C池没有多少流动性，路由器可能会用A交换B,然后用B交换C。钱包可以显示两个步骤为单一交换。路线很重要，因为每个人才库对最终产出贡献自己的费用和价格影响。

## Further reading

- [Uniswap developer guide to swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [Uniswap routing and quote API reference](https://developers.uniswap.org/docs/api-reference/aggregator_quote)
