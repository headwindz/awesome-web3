---
term: "Solana 网络"
topic: "networks-scaling"
definition: "Solana 是一条由程序读写账户数据的区块链。对账户的读写互不冲突时，多笔交易可以并行执行。"
---

两笔 Solana 转账涉及不同账户，彼此都用不到对方要改的数据，就有机会并行执行。如果都要从同一账户扣款，就会发生冲突。

<AccountConflict />

## 为什么交易要列出账户

调用 [Solana 程序](../../smart-contracts/solana-program/zh.md)时，指令会指出要访问的账户，并标明哪些可以写入。运行时能提前看出哪些操作会互相影响。

假如许多玩家都要更新同一张排行榜，这个共享账户就可能成为瓶颈。仅仅增加玩家自己的账户，解决不了共同写入的冲突。

## 为什么共用一张价目表也能并行

两位玩家买道具都要读价目表，各自扣自己的余额。如果共用的账户都只读，两笔购买就可以并行。此时若商店还要改价，修改价目表的交易需要独占写入权限，系统就得决定先改价还是先结账。

## 怎样读一笔含多条指令的付款

Solana 钱包可以在一笔交易里先为收款人创建代币账户，再转入代币。每条指令都指明程序和涉及的账户。若转账失败，建户操作也会回滚，但付费账户仍可能被扣费。重试前先按指令序号查出失败位置。

## Further reading

- [Solana core concepts](https://solana.com/developers/docs/core)
- [Solana whitepaper](https://solana.com/solana-whitepaper.pdf)
- [Solana transaction pipeline and account locking](https://solana.com/developers/docs/core/transactions/transaction-pipeline)
- [Solana transaction execution](https://solana.com/developers/docs/core/transactions)
