---
term: "有效性证明"
topic: "networks-scaling"
definition: "有效性证明让验证方确认一次状态更新符合指定规则，无需把所有计算重做一遍。"
---

两个账户起初合计 30 枚，处理完一批交易后却变成 35 枚。假如规则只允许互相转账，多出来的五枚就无法通过有效性证明的核验。

<Conservation />

## 证明检查的是哪条规则

证明程序把允许的状态变化写成一组约束。验证者给定初始状态和声称的新状态，就能检查证明是否支持这次变化。

如果规则本身允许增发，上面的结论就会变。用户能否自行重建历史，还取决于[数据可用性](../data-availability/zh.md)，不能只看证明是否通过。

## 证明为什么要绑定起始状态

两个批次都从同一笔期初余额扣款。单独看，每个批次都可能给出从该起点出发的有效证明。结算合约接受第一批后，还要核对下一份证明是否从更新后的状态根开始。否则第二份结果对应的仍是已经过去的状态。

## Further reading

- [Ethereum ZK-rollup guide](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
