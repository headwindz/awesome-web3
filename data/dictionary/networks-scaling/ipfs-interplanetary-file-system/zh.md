---
term: "星际文件系统"
topic: "networks-scaling"
definition: "IPFS 是按内容查找数据的点对点系统。要让别人持续下载文件，仍得有人保存并提供副本。"
---

把照片原样搬到另一台服务器，IPFS 内容标识可以不变。改动一个像素，再按相同设置导入，得到的标识就不同了。

<Gallery />

## 知道文件名能找回文件吗

IPFS 用内容标识定位数据。读取[NFT 元数据](../../tokens-nfts/nft-metadata/zh.md)时，客户端可以向提供该内容的节点请求文件，再按标识核验取回的结果。

如果所有节点都删掉副本，只留下标识也找不回原图。想长期展示作品，需要有人持续保存并提供文件。

## 更新网站后怎样保留旧版

项目在两个节点上固定文档目录。修改一页就会改变指向该页的链接，整个目录的内容标识也会变化。发布新标识时保留旧版固定记录，旧版软件用户才能继续查阅。让发布节点暂时离线后再取一次文件，可以检查另一份副本是否可用。

## Further reading

- [What is IPFS?](https://docs.ipfs.tech/concepts/what-is-ipfs/)
- [IPFS persistence and pinning](https://docs.ipfs.tech/concepts/persistence/)
