---
term: "私钥"
topic: "wallets-transactions"
definition: "可用来生成数字签名、授权账户操作的秘密值。"
---

私钥可以为某个账户生成有效签名，从而授权一笔支出。恢复钱包时，可以用备份重新生成这把密钥。有些账户还可以按恢复策略更换签名者。

钱包用私钥生成[数字签名](../digital-signature/zh.md)，其他人无需知道私钥就能验证。谁控制了这把密钥，通常就能授权原持有人所能授权的同样操作。

## 签名时哪些信息留在本地

钱包签署付款时，网络收到的是交易和签名。验证者使用公开信息检查授权，而签名密钥留在设备或托管系统中。这样，用户可以授权这次转账，无需让其他节点获得签署后续交易的能力。

## 为什么恢复资料具有同等权限

在典型的确定性钱包中，一组助记词可以派生一系列私钥。获得恢复资料和必要参数的人，可能重建相同的签名能力。修改钱包应用密码可以保护设备本地的副本。如果私钥已经泄露，要把控制权转到新的凭据上。

## 持有私钥意味着什么

钱包用私钥签名来授权支出，网络用公开信息验证签名。复制了私钥的人也能生成签名。因此，即使区块浏览器早已显示该账户，私钥仍须保密。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
