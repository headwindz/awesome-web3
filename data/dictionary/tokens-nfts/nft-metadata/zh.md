---
term: "NFT 元数据"
topic: "tokens-nfts"
definition: "与 NFT 关联的描述性数据，例如名称、属性和媒体文件引用。"
aliases: ["Token URI","Metadata URI"]
---

ERC-721可以暴露一个代币 URI, ERC-1155 定义一个可以包含代币ID占位符的 URI 机制。URI可能指向服务器上的内容、森林小组或链上编码的数据。代币合约、元数据、媒介和任何法定权利可以有单独的储存和所有权规则。

一个代币 URI 可以返回名称、图像引用和特性。如果它指向[星际文件系统](../../networks-scaling/ipfs-interplanetary-file-system/zh.md), 内容标识符可以使更改可被检测到。更改统一资料交换制度和保留查阅参考文件的规则是独立的。

## 从符号 ID 到 显示数据

收集合同可以暴露一个物品的URI。应用程序将引用的数据取回到其名称、图像和特性上。有些合同直接返回数据，而另一些合同则引用 HTTP 服务器或内容地址文件。URI 格式和应用程序缓存会影响用户所看到的。

## 为什么元数据会改变

收集可改变其磁共振率或改变数据，以稳定磁共振率返回，以此支持披露。固定内容标识符可以使特定文件可以核查，而还需要有人为它服务。检查谁能编辑引用和什么能保持艺术作品可用。

## 为什么艺术作品可以改变而所有权不变

象征性元数据可以指向一个名称、图像和属性。如果合同允许元数据指示器更改，收藏可以显示艺术作品而不移动任何人的标语。当元数据依赖于离线服务器时，可用性也会改变。

## Further reading

- [ERC-721 NFT metadata extension](https://eips.ethereum.org/EIPS/eip-721#specification)
- [ERC-1155 metadata specification](https://eips.ethereum.org/EIPS/eip-1155#metadata)
