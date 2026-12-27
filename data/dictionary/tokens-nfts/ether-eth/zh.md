---
term: "以太币"
topic: "tokens-nfts"
definition: "以太币（ETH）是以太坊的原生货币。用户用它支付网络费用，验证者质押它来参与共识。"
aliases: ["ETH"]
---

假设你转出 1 ETH，另付 0.002 ETH 手续费。余额减少 1.002 ETH，对方收到 1 ETH。同一种资产在这里承担了两种用途。

<Receipt />

## 为什么转代币也会用到 ETH

以太坊用 ETH 给执行工作定价。即使你转的是另一种代币，普通交易的发送账户通常仍需用 ETH 支付执行费。

有些应用只接受统一的代币接口，因此会使用 WETH 这种[封装代币](../wrapped-token/zh.md)。它有独立的合约余额，显示时要和原生 ETH 分开。

## 怎样核对付款人的 ETH 余额

钱包转出 0.2 ETH，实际用掉 21000 单位 gas，每单位成交价为 20 gwei，执行费就是 0.00042 ETH。若无其他资金进出，原有的 1 ETH 会变为 0.79958 ETH，收款方则收到完整的 0.2 ETH。

## Further reading

- [Ethereum.org guide to ether](https://ethereum.org/what-is-ether/)
- [Ethereum proof-of-stake overview](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum gas accounting](https://ethereum.org/developers/docs/gas/)
