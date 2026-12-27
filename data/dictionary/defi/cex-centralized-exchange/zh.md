---
term: "中心化交易所"
topic: "defi"
definition: "中心化交易所（CEX）运营交易市场，用内部账本记录客户余额。买卖成交时，交易所可以直接记账，无需逐笔上链。"
---

买入半枚币，余额马上就变了。交易所可以直接在内部数据库里给买卖双方记账。等到提币去自己的钱包时，你才可能第一次看到公开的转账记录。

<Custody />

## 成交记录和转账记录去哪查

挂单、撮合和余额更新可以全部发生在平台内部。两名用户在同一家平台交易时，平台只需调整各自可用的余额。

提到自己的[钱包](../../wallets-transactions/wallet/zh.md)后，再用交易哈希核对链上到账。成交单号方便平台查账，链上浏览器通常需要的是另一串标识。

## 提现超时后怎样查账

客户端断线前，交易所可能已经受理提现。重试前先用请求编号查提现记录。若接口支持幂等键，同一请求重试时沿用原键，交易所就能识别重复操作。链上交易哈希可能还要过一段时间才生成。

## Further reading

- [Coinbase Exchange documentation](https://docs.cdp.coinbase.com/exchange/introduction)
- [Coinbase deposit and withdrawal APIs](https://docs.cdp.coinbase.com/exchange/reference/exchangerestapi_postwithdrawcrypto)
