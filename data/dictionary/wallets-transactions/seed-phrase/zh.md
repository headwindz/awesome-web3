---
term: "助记词"
topic: "wallets-transactions"
definition: "一组便于人阅读的单词，用于恢复兼容钱包的签名密钥。"
---

在采用 BIP-39 的钱包中，助记词和可选的额外口令共同生成种子。分层钱包可以从该种子派生许多密钥。恢复时，如有额外口令，须使用相同的口令和派生规则。

同一组助记词可以派生多个密钥和地址。用兼容的[分层确定性钱包](../hd-wallet/zh.md)恢复时，可以重建相关账户。派生路径以及额外口令也必须匹配。

## 从备份恢复账户

兼容钱包可以用助记词及所需口令重新派生密钥。看到哪些地址，取决于账户派生路径和钱包所用的规则。如果恢复后第一个显示的地址不一样，即使助记词正确，钱包也可能用了不同的派生路径或账户索引。

## 恢复会在哪里出错

助记词拼写错误或缺词，可能无法通过钱包检查。一组有效的助记词如果配上不同的可选口令，也可能派生出不同钱包。备份只有能重建目标账户时才有效。应像保护私钥一样保护助记词，拿到它的人可能绕过原设备取得签名能力。

## 在更换设备后恢复同一组密钥

如果手机损坏，兼容钱包可以使用正确的助记词和必要的口令重建密钥，再向区块链查询余额。拥有同样恢复信息的任何人也能这么做。因此，即使旧设备已不能使用，仍须妥善保密备份。

## Further reading

- [BIP-39 mnemonic specification](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [BIP-32 hierarchical wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
