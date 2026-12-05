---
term: "程序派生地址"
topic: "smart-contracts"
definition: "在 Solana 上由程序 ID 和选定种子值确定性计算出的地址。"
---

一个程序每次使用用户的地址作为种子，都可以为用户的位置获得相同的地址。PDA没有私钥索拉纳让衍生方案授权在向其他方案打电话时采取行动。

一个程序从种子及其程序ID中产生一个PDA,例如用户地址和应用程序专用标签。由此产生的[地址](../../wallets-transactions/address/zh.md)没有相应的私钥，运行时间允许程序根据规定的规则批准它的行动。

## 制作决定式地址

索拉纳程序可以使用种子及其程序ID 来获得签名键曲线上的一个地址。任何人都可以重复这种推断，允许应用程序查找与已知用户或目的相关的状态。撞击有助于为衍生物找到一个有效的结果。

## 程序如何授权为此采取行动

PDA没有相应的私钥。当拥有程序引用另一个配有适当种子的程序时，运行时间可以确认PDA是该援引的签字人。外部地址和程序的授权规则共同决定相关账户可能发生的情况。

## 从相同的输入中查找相同的账户

索拉纳程序可以使用标签和用户的公用钥匙作为配置地址的种子。了解种子和程序ID的客户可以在没有目录的情况下获得相同的个人数据。运行时间允许程序为该PDA 使用适当的种子在程序引用中运行。

## Further reading

- [Solana PDA derivation](https://solana.com/developers/docs/core/pda/pda-derivation)
- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
