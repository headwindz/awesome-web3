---
term: "数据块（Blob）"
topic: "networks-scaling"
definition: "EIP-4844 引入的 blob 用来发布以太坊限期提供的数据。Rollup 可以用它发布批次数据，费用按独立的市场计算。"
aliases: ["Blob","EIP-4844"]
---

Rollup 把一批数据放进 blob。几个月后还能查到交易，节点却未必再提供当时的原始数据。要重放旧批次，可能得找归档服务。

<BlobLab />

## 为什么数据只保存一段时间

[Rollup](../rollup/zh.md) 把压缩后的交易数据发布给以太坊，让其他人能在规定时间内下载并核验。专门的数据空间使这部分费用可以与普通执行费用分开计算。

链上的承诺可以帮助判断找回的数据是否匹配，却不能直接还原内容。需要长期历史的服务得另行保存原文。

## 合约能读到哪些内容

普通调用数据可以由合约直接读取。换成 blob，合约可以用 BLOBHASH 指令取得对应的版本化哈希，完整数据则由 Rollup 节点另外下载。这样，以太坊合约不用逐字节处理整批交易。发布者既要支付交易执行费，也要另付 blob 数据费。

## 一批数据要占几个 Blob

按 EIP-4844，一个 Blob 有 4096 个域元素，每个占 32 字节。编码后的批次哪怕只多出一个元素，也要再用一个 Blob，或把部分数据留给下一批。多等一些交易可以让更多用户分摊这部分成本，代价是发布时间推迟。

## Further reading

- [EIP-4844 blob transaction specification](https://eips.ethereum.org/EIPS/eip-4844)
- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
