---
term: "零知识 Rollup"
topic: "networks-scaling"
definition: "利用密码学证明说明所提议的状态更新符合规则的 Rollup。"
aliases: ["ZK Rollup","Validity Rollup"]
---

证明人为二层的工程提供证据，核查者在定居点链上检查。数据的提供使其他人可以重建卷土重来状态。仅仅使用有效性证明并不能说明交易细节是否为公众所见。

证明人提供的证据是，一批货物遵守了Rollup过渡规则，结算合同检查了[有效性证明](../validity-proof/zh.md)。用户还需要获得足够的数据，以重建卷式设计下的链状状态。

## 结算合同的检查

证明人出示的加密证据表明，一批货物遵守了由电路或证明程序代表的规则。基准链核查员对照公共投入和承诺核查证据。成功的核查可以授权新状态，而不必在基线链上重新运行任何操作。

## 用户还需要检查什么

证据的报表、数据的可用性和升级控制决定了不同的保证。Rollup可公布重建平衡所需的数据，即使它使用零知识验证系统。隐私取决于整个系统，包括它公布哪些投入和交易细节。

## 校验和用户数据合在一起

一批转账更新了卷铺上的余额。其证据可以证明，新的平衡符合规则，现有国家数据使其他国家能够重建它们与规则互动所需的信息。即使在普通交易细节公开的情况下，也可以使用有效性证明来证明正确性。

## How it works

1. **执行批次**: Rollup处理一组交易并计算最新状态。
2. **提供证据**: 证明人根据卷铺盖的规则检查国家过渡情况，并出具有效证明。
3. **对图层 1 进行校验**: 结算合同核实证据。卷卷还提供所需的状态重建数据。

## Further reading

- [Ethereum ZK-rollup guide](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [ZKsync data availability implementation](https://docs.zksync.io/zksync-protocol/rollup/data-availability)
