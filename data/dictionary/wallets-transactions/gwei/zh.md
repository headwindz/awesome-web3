---
term: "吉魏"
topic: "wallets-transactions"
definition: "1 gwei 等于十亿分之一枚 ETH。钱包用它显示每单位 Gas 的价格，省去小数点后的一长串零。"
---

钱包报价每单位 Gas 25 gwei。乘以 21,000 得到 525,000 gwei，再除以十亿，换成 ETH 就是 0.000525。

<FeeCap />

## 从单价换算到总价

一 gwei 等于十亿 [wei](../wei/zh.md)，一 ETH 又等于十亿 gwei。用 gwei 报单价，就能少写一长串零。

先看单位有没有“每 Gas”。有的话还要乘以实际用量，得到的才是这次执行合计支付的金额。

## 怎样换算接口返回的费率

以太坊接口可能用十六进制的 0x3b9aca00 表示费率。先转成十进制，得到每单位 gas 十亿 wei，再转换单位，就是每单位 gas 一 gwei。若直接把十进制整数当作 gwei，估算结果会放大十亿倍。

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
