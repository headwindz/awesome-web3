---
term: "去中心化交易所"
topic: "defi"
definition: "去中心化交易所（DEX）让交易者从自己的钱包发起兑换，由智能合约完成资产交割。"
---

兑换页面给出直兑和经第三种代币中转两条路。如果中转的两个池子都足够深，少付的价差可能抵过多付的手续费。

<SwapLimit />

## 交易对象是谁

采用[自动做市商](../amm-automated-market-maker/zh.md)的交易所由资金池按规则报价。路由器寻找路径，钱包提交交易，合约按执行时的储备和用户给出的限制结算。

比较路径时要把单位统一。除了预计能拿到多少目标代币，还要考虑多调用一次合约带来的网络费用。

## 谁把交易提交上链

直接换币时，用户向路由合约提交交易。在 UniswapX 这样的订单系统中，用户签署成交条件，由接单方提交结算交易。排查未成交订单要先看订单号、到期时间和金额限制。过期未成交的订单可能从未产生链上交易哈希。

## Further reading

- [Uniswap swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [UniswapX whitepaper](https://uniswap.org/whitepaper-uniswapx.pdf)
