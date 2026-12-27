---
term: "交易序号"
topic: "wallets-transactions"
definition: "以太坊交易序号（nonce）按发送账户分别计数，规定该账户的交易顺序，防止同一笔签名交易在同一条链上重复执行。"
---

以太坊账户已依次发出并执行编号 0 到 6 的交易。下一笔普通交易要用 7。编号 8 的交易得等前面的空缺补上。

<NextNonce />

## 为什么第八笔不能插队

账户序号把同一发送者的普通[交易](../transaction/zh.md)排成一列，避免同一份已执行的签名请求被反复使用。不同发送者则各有自己的序号。

如果两个待处理请求都用 7，网络最终只能在同一段有效历史里执行其中一个。已经入块但执行失败的普通交易也会消耗序号。

## 两个付款进程怎样避免撞号

两个付款进程同时读到下一笔序号是 42，各自从同一以太坊账户发起付款。只有一笔能用该序号结算。共享队列可以分别预留 42 和 43，绑定账单并核对回执。若 42 卡住，即使 43 付费更高也得等待。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
