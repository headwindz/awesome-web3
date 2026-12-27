---
term: "分层确定性钱包"
topic: "wallets-transactions"
definition: "分层确定性钱包（HD 钱包）从一份种子派生出树状密钥。用相同种子和派生路径就能重建对应的密钥。"
aliases: ["Hierarchical Deterministic Wallet","Derivation Path"]
---

恢复钱包后只看到第一个账户，第二个去哪了？一份备份可以派生许多账户，软件还得沿相同编号的分支去找。

<Restore />

## 一份备份如何生成多个账户

钱包从[助记词](../seed-phrase/zh.md)和可能使用的附加口令得到种子，再按派生路径逐层生成密钥。路径里的编号决定沿哪一条分支走到具体账户。

恢复时要核对原钱包使用的路径和账户序号。后来单独导入的私钥可能根本不在这棵树上，需要相应的独立备份。

## 恢复钱包为何会漏掉用过的地址

BIP-44 的地址发现规则采用连续二十个未使用外部地址的间隔上限。若跳过大量地址后才收款，恢复工具可能提前停止扫描。核对备份时，应把原账户的派生路径、钱包支持的扫描设置与已知收款地址对照。

## Further reading

- [BIP-32 hierarchical deterministic wallets](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [BIP-44 multi-account derivation paths](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)
