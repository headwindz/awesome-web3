---
term: "Arbitrum 二层网络"
topic: "networks-scaling"
definition: "Arbitrum 是一组扩容技术，其中的 Arbitrum One 采用乐观 Rollup，在以太坊主链外执行交易，再回到以太坊结算。"
---

商店在 Arbitrum One 收到 ETH，以太坊主网余额却没变。对账时要到顾客实际付款的网络上查回执和余额。

<BatchCost />

## 在两层网络间对账

Arbitrum One 采用[乐观 Rollup](../optimistic-rollup/zh.md)。交易先在二层排序和执行，相关数据及状态声明再提交给以太坊，供外部核验和提出争议。

如果商店希望在主网使用收入，就还要经过跨链流程。原来的收款回执和后来主网到账的记录各有用途。

## 快速提现的费用付给谁

商家可以等标准提现完成，也可以让流动性提供方在以太坊上先垫款。后者先动用自己的资金，之后再通过结算收回。比较两条路径时，除了看实际到账额，还要看垫款条件，以及结算延迟时由谁承担等待成本。

## Further reading

- [Arbitrum introduction](https://docs.arbitrum.io/get-started/arbitrum-introduction)
- [Inside Arbitrum Nitro](https://docs.arbitrum.io/how-arbitrum-works/inside-arbitrum-nitro)
