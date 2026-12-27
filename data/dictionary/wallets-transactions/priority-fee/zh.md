---
term: "优先费"
topic: "wallets-transactions"
definition: "优先费是以太坊交易为争取被打包而按每单位 Gas 支付的小费。受总费率上限约束，实际小费可能低于报价上限。"
aliases: ["Tip","Max Priority Fee Per Gas"]
---

每单位 Gas 总价上限为 30 gwei，小费上限为 3。基础费达到 29 时，留给小费的空间只有 1 gwei。两个上限都会起作用。

<FeeCap />

## 小费上限为什么不一定付满

先从总价上限里扣掉[基础费](../base-fee/zh.md)，再把剩余空间和小费上限比较，取较小者。这个算法的前提是总价上限能覆盖基础费。

如果基础费降到 25，剩余空间就是 5。小费仍受 3 的上限约束，因此实际单价是 28 gwei。

## 怎样从账单中分出小费

以太坊回执显示实际费率为 32 gwei，所在区块的基础费为 30。两者相差 2 gwei，乘以实际使用的六万单位 gas，得到十二万 gwei 小费，即 0.00012 ETH。签名时设置的小费上限可能比实际支付额更高。

## Further reading

- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
- [Ethereum gas and fee guide](https://ethereum.org/developers/docs/gas/)
