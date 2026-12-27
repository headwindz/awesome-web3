---
term: "51% 攻击"
topic: "security"
definition: "51% 攻击指有人滥用过半算力干扰工作量证明网络，例如撤销近期付款或阻碍交易确认。"
---

商家担心刚收到的付款从公认的链上消失。多数算力确实能威胁近期记录，却不能让人拿到顾客的签名密钥。

<Work />

## 多数算力能影响什么

在比特币这样的[工作量证明](../../blockchain-basics/proof-of-work-pow/zh.md)网络中，节点比较有效分支的累计工作量。近期记录若因[区块链重组](../reorg-reorganization/zh.md)被替换，商家看到的付款就可能失去确认。

全节点仍会检查每笔交易是否满足签名和发行规则。算力占优不能让伪造的签名通过这些检查，也不等于拥有全网半数资产。

## 怎样判断一起异常事件

充值服务发现六个已经接纳的区块被替换。调查时应保留新旧区块哈希、共同祖先和两条分支的累计工作量。深度重组足以让平台暂缓入账、调查原因，但仅凭重组深度无法判断谁控制了矿机。

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
