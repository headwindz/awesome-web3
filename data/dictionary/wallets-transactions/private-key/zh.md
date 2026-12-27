---
term: "私钥"
topic: "wallets-transactions"
definition: "私钥是用来签署消息或交易的秘密数据。任何拿到副本的人都能用它生成签名。"
---

朋友知道你的地址就能给你转账。动用这笔钱还需要生成有效签名的能力。在常见的单密钥钱包里，这个能力来自私钥。

<Verify />

## 私钥为什么不能交给客服

掌握私钥的人可以在自己的设备上生成[数字签名](../digital-signature/zh.md)。网络核验的是签名是否有效，无法通过这份签名区分原主人和拿到副本的其他人。

修改钱包应用的解锁密码通常只会影响本机保存的副本。已经复制到别处的密钥仍然能用，所以私钥必须始终保密。

## 重置应用密码能换掉密钥吗

钱包密码可能只保护本地加密保存的密钥副本。修改密码后，这份副本有了新密码保护。另一台已经持有相同私钥的设备仍能签名。要把普通密钥账户里的资产交给新密钥控制，需要生成新密钥并授权转移资产。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
