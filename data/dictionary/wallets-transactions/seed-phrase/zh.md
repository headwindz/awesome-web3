---
term: "助记词"
topic: "wallets-transactions"
definition: "助记词是一组有固定顺序的单词，兼容的钱包可以用它重建密钥。如果设置了额外口令，恢复时还需要该口令。"
---

手机坏了，新手机的解锁码也换了。兼容钱包仍可以用助记词和必要的附加口令恢复原账户。手机解锁码管的是设备访问。

<Restore />

## 为什么顺序也要保留

在常见的[分层确定性钱包](../hd-wallet/zh.md)里，单词及其顺序共同编码恢复材料。如果原先还设置了附加口令，输入不同口令可能打开另一组看起来完全正常的账户。

恢复时应在可信的钱包环境里核对已知地址。不要把整组词发给客服或输入网页来测试是否正确。

## 助记词正确为什么恢复出空钱包

BIP-39 可以把助记词与可选的附加口令组合起来生成种子。口令不同，种子就不同，恢复过程可能顺利完成，显示的却是陌生地址。应在可信设备上核对已知收款地址和原来的派生设置。附加口令与应用的本地解锁密码要分清。

## Further reading

- [BIP-39 mnemonic specification](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [BIP-32 hierarchical wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [MetaMask guide to recovery phrases and keys](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
