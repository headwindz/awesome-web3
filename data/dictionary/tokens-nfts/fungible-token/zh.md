---
term: "同质化代币"
topic: "tokens-nfts"
definition: "同质化代币的各单位可以互换，合约只要记录每个账户持有多少，无需逐枚编号。"
---

游戏先发三枚金币，又发五枚。花掉两枚时，商店只检查余额够不够，无须指定花的是哪两枚。

<Inventory />

## 只记数量有什么好处

系统把三枚和五枚合并成八枚，花掉两枚后记六枚就够了。同一类资产的每个单位按相同规则使用，账本可以直接加减。

若金币换成有座位号的门票，就还要指出转走的是哪一张。这正是 [NFT](../nft-non-fungible-token/zh.md) 这类逐件编号的记录方式能解决的问题。

## 退款时需要找回原来的币吗

商店用同一个账户收了两位顾客各十枚代币。给第一位退款时，只需有十枚可用的同种代币。合并后的余额无法分辨每枚币来自哪张订单，因此账务系统仍要另外保存原付款编号。

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solana token basics](https://solana.com/docs/tokens)
