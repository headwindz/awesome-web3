---
term: "程序派生地址"
topic: "smart-contracts"
definition: "Solana 的程序派生地址（PDA）由程序 ID 和种子等信息算出。对应程序无需私钥就能代表该地址授权操作。"
---

Solana 游戏要给每位玩家建一个积分账户。用玩家地址和固定标签作输入，游戏程序和网页就能各自找到同一个账户。

<Pda />

## 找到地址以后谁能操作

程序派生[地址](../../wallets-transactions/address/zh.md)由种子、程序 ID 等信息按规则算出。相同输入能定位同一位置，游戏就不用另外维护一张玩家到积分账户的对照表。

能算出位置和有权修改数据是两回事。派生地址没有对应的普通签名私钥，运行时会在程序调用时检查相应的授权条件。

## 怎样找到用户的资料账户

程序把固定的资料标签和钱包公钥作为种子。客户端结合程序 ID 求出规范的 bump 值，就能定位同一地址。账户尚未创建时也能推导出地址，所以应用还要读取账户，确认资料是否已经初始化。

## Further reading

- [Solana PDA derivation](https://solana.com/developers/docs/core/pda/pda-derivation)
- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
