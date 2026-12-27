---
term: "测试网"
topic: "networks-scaling"
definition: "测试网是独立运行的区块链，开发者和用户可以在上面演练交易、测试应用，无需花费主网资产。"
---

开发者给一百名玩家发测试币，反复重置游戏。团队可以在测试网上观察交易如何失败，也省下每次演练要花的主网币。

<Network />

## 测试币能验证什么

领到测试币后，可以练习发交易、阅读回执、观察合约报错。测试失败时，开发者能拿着交易记录重现问题。

切换到[主网](../mainnet/zh.md)后，部署地址、拥堵水平和资产价格都可能变化。测试通过仍需重新核对正式环境的配置。

## 测试时怎样覆盖失败路径

团队先用余额充足的钱包测试代币结账，再分别模拟授权额度不足和选错网络。第一种情况应保留账单未支付状态，第二种应在签名前就提示切换网络。把测试合约地址记下来，其他人才能复现每种结果。

## Further reading

- [Ethereum networks](https://ethereum.org/developers/docs/networks/)
- [EIP-155: Simple replay attack protection](https://eips.ethereum.org/EIPS/eip-155)
