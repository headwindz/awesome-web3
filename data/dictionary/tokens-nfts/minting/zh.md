---
term: "铸造"
topic: "tokens-nfts"
definition: "铸造指创建新的代币单位或登记一枚新的 NFT，并把它们分配给账户。"
---

系列预留了 1 到 100 号。首位买家领取 17 号时，合约创建归属记录。以后再卖出 17 号，变的是持有人，藏品数量没增加。

<SupplyChange />

## 哪一步增加了供应量

铸造会按合约规则创建新单位。对[同质化代币](../fungible-token/zh.md)来说，常见结果是总量和收款余额一起增加。对编号藏品来说，则会出现新的持有人记录。

预告的系列规模可能只是上限。想知道已经发行了多少，还要查实际铸造记录，并留意是否发生过销毁。

## 发到用户手里就算新铸造吗

游戏先在金库里创建一万件道具，再把一百件转给玩家。分发改变了所有权，供应量没有增加。统计新增发行时应只计算最初创建的部分。按 ERC-721 的惯例，来源为零地址的 Transfer 事件表示铸造。

## Further reading

- [OpenZeppelin ERC-721 minting](https://docs.openzeppelin.com/contracts/5.x/erc721)
- [Solana token mint accounts](https://solana.com/docs/tokens)
