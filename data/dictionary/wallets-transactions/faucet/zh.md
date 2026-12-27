---
term: "水龙头"
topic: "wallets-transactions"
definition: "水龙头是发放少量代币的服务，常用来给开发者提供测试应用所需的测试网手续费。"
---

测试钱包里明明有代币，却因为缺少测试网的手续费资产而转不出去。水龙头可以发放少量测试币，让第一笔交易跑起来。

<Network />

## 为什么领到币还是不能用

不同[测试网](../../networks-scaling/testnet/zh.md)各自记账。水龙头把测试币发到指定网络，钱包切到另一个网络时，即使地址一样也查不到这笔余额。

领取记录里可以核对网络、地址和交易状态。正常发放只需要知道收款地址，任何要求提交助记词的页面都应关闭。

## 一次领水够跑几次测试

水龙头发放 0.01 枚测试 ETH。假设每单位 gas 收费 10 gwei，一次测试消耗十万单位 gas，就要 0.001 枚测试 ETH。若费率不变且不转出本金，这笔钱够跑十次。安排测试时还要给初始化和失败交易留出余额。

## Further reading

- [Ethereum networks and testnets](https://ethereum.org/developers/docs/networks/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
