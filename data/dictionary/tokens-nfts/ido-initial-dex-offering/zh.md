---
term: "首次去中心化交易所发行"
topic: "tokens-nfts"
definition: "首次去中心化交易所发行（IDO）通过去中心化交易平台推出代币，按发行规则分配额度并安排开盘交易。"
---

首发时每枚定价一元，共售出 100 枚。随后开放交易池，第一笔公开兑换按池内储备计算，成交价就可能偏离发行价。

## 首发和开放交易有什么区别

项目可能先限定参与名单和每人额度，再到[去中心化交易所](../../defi/dex-decentralized-exchange/zh.md)建立交易池。前一阶段按销售规则分配，后一阶段按市场条件兑换。

核对一次发行时，可以把认购、领取和首次交易分别找出来。同一项目的三个环节可能由不同合约负责。

## 同一场拍卖为何会有多个成交价

在 Uniswap 连续清算拍卖中，符合条件的出价可以跨多个区块参与。每块按本块的统一出清价卖出部分代币。限价为 2 的买家可能在出清价 1.8 的区块获得份额，却无法参与随后出清价为 2.1 的区块。

## Further reading

- [Uniswap Liquidity Launchpad overview](https://developers.uniswap.org/docs/liquidity/liquidity-launchpad/overview)
- [Uniswap auction design paper](https://developers.uniswap.org/whitepaper_cca.pdf)
