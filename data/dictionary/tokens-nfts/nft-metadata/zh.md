---
term: "NFT 元数据"
topic: "tokens-nfts"
definition: "NFT 元数据描述代币的名称、属性和关联媒体。钱包通常沿着合约提供的链接获取这些信息。"
aliases: ["Token URI","Metadata URI"]
---

画廊能正确显示持有人，缩略图却是空白。归属记录已经查到了，出问题的可能是描述文件，也可能是文件指向的图片。

<Gallery />

## 从编号追到图片

应用先按合约和编号找到描述文件的位置，再读取其中的名称、属性和图片链接。如果链接使用 [IPFS](../../networks-scaling/ipfs-interplanetary-file-system/zh.md)，还需要有节点能提供对应内容。

排查空白图时，逐个检查这两次读取。描述文件能打开而图片打不开，问题就出在后一段路径。

## 怎样展开 ERC-1155 的元数据地址

ERC-1155 的 URI 可以带有 {id} 占位符。编号 26 要先转为十六进制 1a，再在左边补 62 个零，凑成 64 位小写十六进制字符串。若直接填十进制的 26，就可能找不到本来存在的图片。

## Further reading

- [ERC-721 NFT metadata extension](https://eips.ethereum.org/EIPS/eip-721#specification)
- [ERC-1155 metadata specification](https://eips.ethereum.org/EIPS/eip-1155#metadata)
