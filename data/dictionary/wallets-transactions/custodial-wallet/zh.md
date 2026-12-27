---
term: "托管钱包"
topic: "wallets-transactions"
definition: "托管钱包由服务商管理签名密钥。客户登录服务商提供的账户，向平台申请提币。"
---

重设交易所密码后，你又能使用账户余额了。平台掌握签名流程，可以在核验身份后恢复你的提现权限。

<Custody />

## 登录密码控制什么

账户密码用来让平台确认你有权发起请求。链上付款所需的[私钥](../private-key/zh.md)则由托管方管理，平台可以按内部流程处理审核、限额和账户找回。

同一平台内转账有时只更新内部余额。提到外部地址后，才有一笔可以在相应网络上独立查询的交易。

## 共用充值地址怎样对账

在支持备注的网络上，托管方可能让多位客户共用一个地址，再用备注区分账户。漏填备注时，链上可能已确认收款，平台却无法自动入账。客服可以结合网络、金额和交易编号查找这笔尚未匹配的充值。

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Choosing a Bitcoin wallet](https://bitcoin.org/en/choose-your-wallet)
- [Coinbase destination tags and memos](https://help.coinbase.com/en/coinbase/trading-and-funding/sending-or-receiving-cryptocurrency/destination-tag-memo-faq)
