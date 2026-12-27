---
term: "白名单"
topic: "tokens-nfts"
definition: "白名单把铸造等操作限定在获准参与者之内。入选后，参与者可能还要满足其他条件。"
---

发售名单上有 500 个地址，商品只有 300 件。上榜意味着有资格参加，最终谁能买到还要看分配规则。

<SupplyRace />

## 名单怎样进入合约

项目可以用[默克尔树](../../blockchain-basics/merkle-tree/zh.md)把地址和各自额度整理成一个根。领取时，用户提交与自己相关的证明，合约只需对照保存的根核验。

名单核验通过后，合约还要检查剩余库存和该地址已经购买的数量。资格、个人限额和总库存分别限制不同的事情。

## 怎样落实每个地址的领取上限

发售方把地址和五枚额度一起写进默克尔树的叶子。买家提交收录证明后先领两枚。合约还要记下已领数量，下一次再领四枚才会被拒绝。有效证明可以反复提交，剩余额度要靠应用自己记录。

## Further reading

- [OpenZeppelin Merkle proof utilities](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof)
- [ERC-3643 permissioned token standard](https://eips.ethereum.org/EIPS/eip-3643)
