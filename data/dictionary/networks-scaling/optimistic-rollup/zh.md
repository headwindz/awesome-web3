---
term: "乐观 Rollup"
topic: "networks-scaling"
definition: "向结算层发布二层状态声明，并允许挑战者用证明系统质疑错误声明的 Rollup。"
aliases: ["Optimistic L2"]
---

用户在第二层进行交易，而Rollup则公布数据，并按状态向以太坊申报。争议程序可以解决被质疑的索赔是否符合执行规则的问题。撤离可能要经过一个挑战期 才能在以太坊上完成

用户可以很快看到乐观的Rollup交易，而公布的结果仍然可以质疑。如果设计允许有效的[错误证明](../fault-proof/zh.md)拒绝不良承诺，则退出过程需要足够的时间进行核查。

## 如何处理有争议的索赔要求

一份卷卷公布了一项通过处理交易产生的关于国家的要求。其结算合同规定了对虚假索赔提出质疑的期限和程序。该机制取决于参与者是否拥有核查结果所需的数据和机会。

## 为什么确认会分阶段到来

定序器可以很快确认一项交易。批量出版和解决国家索赔以后发生。撤离可能取决于稍后阶段。阅读桥或区块浏览器显示的状况，然后将当地执行等同于最终解决。

## 从当地执行到接受的索赔

一组传输在Rollup时执行。操作员张贴数据和关于结果状态的主张，设计允许在质疑窗口中出现符合资格的争议。开宗明义的撤回可能取决于这一窗口和任何争端的解决。

## How it works

1. **在二层 执行**: 交易在卷卷中进行和处理。
2. **发布到图层 1**: 卷卷提供了交易数据，并提出了关于结果状况的索赔要求。
3. **允许争议**: 协议允许在质疑期间对不正确的主张提出质疑。
4. **完成结算**: 在符合协议要求之后，索赔可用于符合条件的提款。

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
