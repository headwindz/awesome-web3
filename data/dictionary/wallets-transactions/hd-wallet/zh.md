---
term: "分层确定性钱包"
topic: "wallets-transactions"
definition: "从同一个根密钥按层级确定性派生一整棵密钥树的钱包。"
aliases: ["Hierarchical Deterministic Wallet","Derivation Path"]
---

提取路径选择分支和密钥索引。钱包软件可以按链条、账户和地址组织这些路径。回收需要相同的根种子材料和相关衍生路径，这就是为什么同一个回收短语可以在配置不同的钱包中显示不同地址的原因。

一个HD钱包从一个种子中提取了一棵钥匙树。当将[助记词](../seed-phrase/zh.md)导入到另一个应用程序时，应用程序必须使用相同的导出路径来重建用户期待看到的地址。

## 备份中的一棵密钥树

分级决定式钱包从共享根材料开始，使用定义路径获取子密钥。它可以产生一个新的接收地址，而无需为每个地址提供新的恢复备份。兼容的软件如果具备所需的秘密材料并遵循相同的路径，可以在以后得出相同的地址。

## 为什么两个钱包可以显示不同的账户

衍生路径可以识别网络会议、账户、变更分支和地址索引。钱包应用程序可以为这些字段选择不同的默认值或扫描不同的区域。写下您使用的钱包的回收要求，以便恢复能找到预期的账户及其更改地址。

## 一个后援怎么找回几个地址

钱包可以通过不同的衍生路径从同一个根上获取其第一和第二个接收地址。如果使用预期路径和任何所需的密码句，则以兼容的软件恢复备份可恢复这些地址。因此，备份覆盖的范围超过目前屏幕上的地址。

## Further reading

- [BIP-32 hierarchical deterministic wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [BIP-44 multi-account derivation paths](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)
