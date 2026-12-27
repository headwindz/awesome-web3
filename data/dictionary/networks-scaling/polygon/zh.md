---
term: "Polygon 网络"
topic: "networks-scaling"
definition: "Polygon 是一组区块链技术。其中的 Polygon PoS 由自己的验证者维护，并定期向以太坊提交检查点。"
---

教程写着“部署到 Polygon”，查合约前先弄清它指哪张网络。Polygon PoS 和 Polygon zkEVM 各有自己的历史，交易结算方式也不同。

<Network />

## 先把网络全名写清楚

Polygon 这个名字可以指一组扩容技术。阅读旧教程时，找出它列出的链 ID、区块浏览器和部署地址，才能判断示例适用于哪个环境。

如果资产实际在另一条链上，切换钱包视图只会改变查询位置。要转移资产，还要看相应的[跨链桥](../bridge/zh.md)是否支持这条路径。

## 追踪 Polygon PoS 检查点

Bor 负责生产包含付款的区块，Heimdall 验证者协调生成检查点，把一段区块的摘要提交给以太坊。若退出流程还在等检查点，可以把付款的 Bor 区块高度与最新检查点覆盖范围对照。较早一批的提交记录覆盖不到后来的付款。

## Further reading

- [Polygon PoS overview](https://docs.polygon.technology/pos/overview/)
- [Polygon PoS architecture](https://docs.polygon.technology/pos/architecture/overview/)
