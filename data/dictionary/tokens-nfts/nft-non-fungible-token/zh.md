---
term: "非同质化代币"
topic: "tokens-nfts"
definition: "非同质化代币（NFT）是一条可单独识别、在链上记录归属的数字凭证。相关作品的使用权取决于另行约定的条款。"
---

两张票同价，座位却不同。该退 13 号票却退了 12 号，座位归属就乱了。即便价格相同，单张票的编号也有意义。

<Inventory />

## 怎样认出同一件藏品

链、合约和编号一起确定一枚代币。持有人可以改变，编号仍能把前后两次转让串起来。应用再读取 [NFT 元数据](../nft-metadata/zh.md)，才知道该显示哪排哪座。

在真实票务系统里，进场资格还要看主办方是否认可转让、门票是否已经核销。链上持有记录只回答其中一部分。

## 入场时怎样核验门票

场馆先核对门票合约和代币编号，再要求当前持有人签署本次入场专用的消息。扫码设备还要登记该票已经使用。若少了这一步，同一持有人仍能再次出示有效代币，因为持有门票与是否已经入场是两件事。

## Further reading

- [ERC-721 standard](https://eips.ethereum.org/EIPS/eip-721)
- [Creative Commons NFT FAQ](https://creativecommons.org/cc-and-nfts/)
- [Sign-In with Ethereum challenges](https://eips.ethereum.org/EIPS/eip-4361)
