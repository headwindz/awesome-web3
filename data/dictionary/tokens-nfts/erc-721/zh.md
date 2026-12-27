---
term: "ERC-721 非同质化代币标准"
topic: "tokens-nfts"
definition: "ERC-721 规定合约怎样记录独立代币的归属和转移。同一合约内，每件物品由各自的代币编号标识。"
---

同一条链上，两个系列都在卖 42 号藏品。要说清你指哪一个，得把编号和系列的合约地址放在一起。

<TicketHistory />

## 编号和图片分别从哪里来

给定合约地址和编号，应用可以查询当前持有人。标题、图片等内容通常还要通过 [NFT 元数据](../nft-metadata/zh.md)另行读取。

两枚编号不同的代币可以指向同一张图。核对藏品时先看链、合约和编号，再检查作品内容和授权范围。

## 把 NFT 转给合约前会检查什么

用 safeTransferFrom 把 NFT 发给有代码的合约时，接收方须通过 onERC721Received 返回约定值。金库可以借此记下存款人和代币编号。若返回值不符，转账就会回滚，减少误存到无法接收 NFT 的合约的情况。

## Further reading

- [ERC-721 standard](https://eips.ethereum.org/EIPS/eip-721)
- [OpenZeppelin ERC-721 guide](https://docs.openzeppelin.com/contracts/5.x/erc721)
