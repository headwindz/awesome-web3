---
term: "零知识 Rollup"
topic: "networks-scaling"
definition: "ZK-Rollup 把交易分批处理，向基础链提交有效性证明供核验。交易数据仍可能公开。"
aliases: ["ZK Rollup","Validity Rollup"]
---

Rollup 可以公开交易数据，同时用零知识证明核验整个批次。这里直接受益的是基础链，它可以一次核对许多笔更新。

<BatchCost />

## 谁负责算，谁负责验

二层执行交易，证明系统根据旧状态、交易和新结果生成[有效性证明](../validity-proof/zh.md)。基础链上的验证合约检查证明，通过后才按协议接受更新。

证明生成和数据发布都需要时间。钱包显示的二层执行时间与基础链验收时间可能不同，查提款时要分清这两个阶段。

## How it works

1. **执行交易**: 二层节点处理一批交易，计算新的状态。
2. **生成证明**: 证明系统为这一批状态变化生成有效性证明。
3. **链上验收**: 基础链合约核验证明，按规则接受新状态。

## 证明生成跟不上时会怎样

看板显示已执行到第 120 批，已发布到第 118 批，已验证到第 114 批。第 117 批里的转账已经发布数据，仍在等待验证。分别跟踪三个进度，就能区分数据提交慢，还是生成证明或验证证明的环节出现积压。

## Further reading

- [Ethereum ZK-rollup guide](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [ZKsync data availability implementation](https://docs.zksync.io/zksync-protocol/rollup/data-availability)
