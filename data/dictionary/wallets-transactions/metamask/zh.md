---
term: "MetaMask 钱包"
topic: "wallets-transactions"
definition: "MetaMask 是连接账户和链上应用的钱包。应用请求连接、签名或发送交易时，用户可以在钱包里查看并决定是否同意。"
---

把已有账户导入 MetaMask，过去的转账就显示出来了。应用读取的是所选网络上这个地址已有的记录，无须重新转账。

<Network />

## 切换网络时变了什么

切换网络主要改变查询和发送请求的目的地。账户地址可能保持不变，余额和代币列表却来自另一份账本。

本地创建的账户由钱包管理[私钥](../private-key/zh.md)，连接硬件设备时则可以交由设备签名。排查账户问题前，先分清账户最初是怎样添加的。

## 恢复后为什么少了一个账户

同一个 MetaMask 界面可以同时显示助记词派生账户、单独导入的账户和连接的硬件钱包。恢复助记词只能重建由它派生的账户。可以把缺少的公开地址与旧记录核对，找出它原来使用哪一种签名方式。

## Further reading

- [MetaMask getting started](https://support.metamask.io/start/getting-started-with-metamask/)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
- [MetaMask on local wallet data and recovery](https://support.metamask.io/configure/wallet/how-to-reset-your-wallet/)
