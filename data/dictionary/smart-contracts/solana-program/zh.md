---
term: "Solana 程序"
topic: "smart-contracts"
definition: "Solana 程序按照指令处理交易指定的账户。应用通常把会变化的数据保存在独立账户中。"
---

游戏用同一个 Solana 程序更新两名玩家的积分。两次指令传入不同的积分账户，同一套规则就能处理两份独立记录。

<AccountConflict />

## 代码和数据放在哪里

程序提供检查和修改积分的逻辑，玩家的数据放在指令传入的账户里。程序需要核对账户归属、签名和玩家身份之间的对应关系。

游戏还可以使用[程序派生地址](../program-derived-address-pda/zh.md)给每位玩家安排可重复计算的存储位置，让客户端知道该传哪个账户。

## 程序为什么要列出账户

积分程序要更新玩家记录，交易需把玩家数据账户标成可写，另外传入有权操作的签名账户。程序比对记录中的授权信息后才修改分数。可写标记只表明这次执行可能修改数据，调用者是否有权改这名玩家的分数还要单独判断。

## Further reading

- [Solana developer terminology](https://solana.com/developers/docs/references/terminology)
- [Solana instruction structure](https://solana.com/developers/docs/core/instructions/instruction-structure)
